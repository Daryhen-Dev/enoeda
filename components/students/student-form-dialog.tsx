"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { useRouter } from "next/navigation"
import {
  AlertCircleIcon,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { toast } from "sonner"

import {
  createStudent,
  findStudentsWithSameName,
  getStudentById,
  updateStudent,
  type StudentDuplicateNameMatch,
} from "@/lib/domain/students/actions"
import { enrollStudent } from "@/lib/domain/disciplines/actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  COMMON_MESSAGES,
  ENROLLMENT_MESSAGES,
  PRODUCT_TERMS,
  STUDENT_FORM_MESSAGES,
  STUDENT_MESSAGES,
  STUDENT_MISSING_DATA_MESSAGES,
  TOAST_MESSAGES,
} from "@/lib/localization/es-ec"

export interface ActiveBranchOption {
  id: string
  name: string
}

export interface DisciplineOption {
  id: string
  name: string
}

interface StudentFormValues {
  branch_id: string
  first_name: string
  surname: string
  national_id: string
  email: string
  phone: string
  date_of_birth: string
  discipline_ids: string[]
  enrolled_at: string
  billing_mode: "monthly" | "per_class"
}

/**
 * Optional values used to prefill the create form (e.g. when converting a
 * trial-class guest into a student). Only create mode applies them.
 */
export interface StudentFormPrefill {
  first_name?: string
  surname?: string
  phone?: string
  /** Discipline preselected in the enrollment checkbox list. */
  discipline_id?: string
}

interface StudentFormDialogProps {
  branches: ActiveBranchOption[]
  disciplines?: DisciplineOption[]
  studentId?: string
  lockedBranchId?: string
  branchId?: string
  /** Called after a student is created (create mode only). */
  onCreated?: (studentId: string) => void
  /** Optional prefill values applied when the create form opens. */
  prefill?: StudentFormPrefill
  /** Controlled open state; when provided the built-in trigger is hidden. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function getTodayString(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function getDefaultValues(): StudentFormValues {
  return {
    branch_id: "",
    first_name: "",
    surname: "",
    national_id: "",
    email: "",
    phone: "",
    date_of_birth: "",
    discipline_ids: [],
    enrolled_at: getTodayString(),
    billing_mode: "monthly",
  }
}

function formatDateForInput(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

function hasActiveBranch(branches: ActiveBranchOption[], branchId: string): boolean {
  return branches.some((branch) => branch.id === branchId)
}

/** Debounce for the duplicate-name lookup, mirroring the roster/candidate searches. */
export const STUDENT_DUPLICATE_NAME_DEBOUNCE_MS = 300

export function StudentFormDialog({
  branches,
  disciplines = [],
  studentId,
  lockedBranchId,
  branchId: contextBranchId,
  onCreated,
  prefill,
  open: controlledOpen,
  onOpenChange,
}: StudentFormDialogProps) {
  const router = useRouter()
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setIsOpen] = useState(false)
  const isOpen = isControlled ? (controlledOpen as boolean) : internalOpen
  const [isLoadingStudent, setIsLoadingStudent] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)
  const branchFieldId = useId()
  const firstNameId = useId()
  const surnameId = useId()
  const nationalId = useId()
  const emailId = useId()
  const phoneId = useId()
  const dateOfBirthId = useId()
  const enrolledAtId = useId()
  const billingModeId = useId()
  const form = useForm<StudentFormValues>({
    defaultValues: {
      ...getDefaultValues(),
      branch_id: lockedBranchId ?? "",
    },
    mode: "onBlur",
  })
  const isEditing = studentId !== undefined
  const isPending = form.formState.isSubmitting || isLoadingStudent

  // Duplicate-name warning (create mode only): debounced lookup of students
  // with the same first name AND surname in the branch, reusing the seq-guard
  // pattern of the roster/quick-entry searches; setState only ever runs inside
  // timer/async callbacks, never synchronously in the effect body.
  const [duplicateMatches, setDuplicateMatches] = useState<
    StudentDuplicateNameMatch[]
  >([])
  const duplicateSeqRef = useRef(0)
  const watchedFirstName = useWatch({ control: form.control, name: "first_name" })
  const watchedSurname = useWatch({ control: form.control, name: "surname" })
  const watchedBranchId = useWatch({ control: form.control, name: "branch_id" })

  useEffect(() => {
    if (isEditing) {
      return
    }

    const firstName = watchedFirstName.trim()
    const surname = watchedSurname.trim()
    const branchId = lockedBranchId ?? watchedBranchId
    const canLookup = Boolean(firstName && surname && branchId)

    async function loadDuplicates() {
      const seq = ++duplicateSeqRef.current
      try {
        const result = await findStudentsWithSameName({
          branch_id: branchId,
          first_name: firstName,
          surname,
        })
        if (seq !== duplicateSeqRef.current) return
        // Lookup errors fail silently: the warning stays hidden.
        setDuplicateMatches(
          result.success && result.data ? result.data.matches : []
        )
      } catch {
        if (seq === duplicateSeqRef.current) {
          setDuplicateMatches([])
        }
      }
    }

    const timer = setTimeout(
      () => {
        if (!canLookup) {
          setDuplicateMatches([])
          return
        }
        void loadDuplicates()
      },
      canLookup ? STUDENT_DUPLICATE_NAME_DEBOUNCE_MS : 0
    )
    return () => clearTimeout(timer)
  }, [
    isEditing,
    watchedFirstName,
    watchedSurname,
    watchedBranchId,
    lockedBranchId,
  ])

  const title = isEditing
    ? STUDENT_FORM_MESSAGES.EDIT_TITLE
    : STUDENT_FORM_MESSAGES.CREATE_TITLE
  const submitLabel = isEditing
    ? STUDENT_FORM_MESSAGES.SAVE_CHANGES
    : COMMON_MESSAGES.CREATE

  async function loadStudent() {
    if (studentId === undefined) {
      return
    }

    setIsLoadingStudent(true)
    setActionError(null)

    try {
      const result = await getStudentById(studentId, contextBranchId ?? "")

      if (!result.success || result.data === undefined) {
        setActionError(result.error ?? STUDENT_FORM_MESSAGES.LOAD_FAILURE)
        return
      }

      form.reset({
        branch_id: contextBranchId ?? lockedBranchId ?? result.data.branch_id,
        first_name: result.data.first_name,
        surname: result.data.surname,
        national_id: result.data.national_id ?? "",
        email: result.data.email ?? "",
        phone: result.data.phone ?? "",
        date_of_birth:
          result.data.date_of_birth === null
            ? ""
            : formatDateForInput(result.data.date_of_birth),
        discipline_ids: [],
        enrolled_at: getTodayString(),
        billing_mode: "monthly",
      })
    } catch {
      setActionError(STUDENT_FORM_MESSAGES.LOAD_FAILURE)
    } finally {
      setIsLoadingStudent(false)
    }
  }

  function buildCreateDefaults(): StudentFormValues {
    return {
      ...getDefaultValues(),
      branch_id: lockedBranchId ?? "",
      ...(prefill
        ? {
            first_name: prefill.first_name ?? "",
            surname: prefill.surname ?? "",
            phone: prefill.phone ?? "",
            discipline_ids: prefill.discipline_id ? [prefill.discipline_id] : [],
          }
        : {}),
    }
  }

  function handleOpenChange(nextIsOpen: boolean) {
    if (isPending) {
      return
    }

    if (isControlled) {
      onOpenChange?.(nextIsOpen)
    } else {
      setIsOpen(nextIsOpen)
    }
    setActionError(null)
    form.reset(
      nextIsOpen && !isEditing ? buildCreateDefaults() : {
        ...getDefaultValues(),
        branch_id: lockedBranchId ?? "",
      }
    )

    if (nextIsOpen && isEditing) {
      void loadStudent()
    }
  }

  // Controlled open (e.g. opened from a guest conversion flow): the parent
  // flips `open` programmatically, so the create form is prefilled here.
  useEffect(() => {
    if (isOpen && !isEditing && !isPending) {
      form.reset(buildCreateDefaults())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- prefill is applied on open only
  }, [isOpen, isEditing])

  // Controlled open in edit mode (e.g. the directory row actions menu): the
  // parent flips `open` programmatically, so the student is loaded here
  // instead of in the trigger handler. Deferred like the duplicate lookup so
  // the effect body never sets state synchronously.
  useEffect(() => {
    if (!isControlled || !isOpen || !isEditing) {
      return
    }

    const timer = window.setTimeout(() => {
      void loadStudent()
    }, 0)

    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one load per open
  }, [isControlled, isOpen, isEditing])

  async function handleSubmit(values: StudentFormValues) {
    if (isLoadingStudent) {
      return
    }

    setActionError(null)

    // Optional identity fields round-trip as strings in the form but are
    // stored as NULL: an empty input clears the field.
    const optionalIdentity = {
      national_id: values.national_id === "" ? null : values.national_id,
      email: values.email === "" ? null : values.email,
      date_of_birth: values.date_of_birth === "" ? null : values.date_of_birth,
      phone: values.phone === "" ? null : values.phone,
    }

    try {
      if (isEditing) {
        const result = await updateStudent(
          {
            id: studentId,
            ...values,
            ...optionalIdentity,
            branch_id: contextBranchId ?? lockedBranchId ?? values.branch_id,
          },
          contextBranchId
        )
        if (!result.success) {
          setActionError(result.error ?? STUDENT_FORM_MESSAGES.SAVE_FAILURE)
          return
        }
        toast.success(TOAST_MESSAGES.STUDENT_UPDATED)
      } else {
        // Create student, then enroll in selected disciplines
        const createResult = await createStudent({
          ...values,
          ...optionalIdentity,
          is_active: true,
        })
        if (!createResult.success || !createResult.data) {
          setActionError(createResult.error ?? STUDENT_FORM_MESSAGES.SAVE_FAILURE)
          return
        }

        if (values.discipline_ids.length > 0) {
          const enrollResult = await enrollStudent({
            student_id: createResult.data.id,
            discipline_ids: values.discipline_ids,
            branch_id: values.branch_id,
            enrolled_at: values.enrolled_at || undefined,
            billing_mode: values.billing_mode,
          })
          if (!enrollResult.success) {
            setActionError(enrollResult.error ?? STUDENT_FORM_MESSAGES.SAVE_FAILURE)
            return
          }
        }
        toast.success(TOAST_MESSAGES.STUDENT_CREATED)
        onCreated?.(createResult.data.id)
      }

      form.reset(getDefaultValues())
      if (isControlled) {
        onOpenChange?.(false)
      } else {
        setIsOpen(false)
      }
      router.refresh()
    } catch {
      setActionError(STUDENT_FORM_MESSAGES.SAVE_FAILURE)
    }
  }

  const { errors } = form.formState

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      {!isControlled && (
        <SheetTrigger
          render={<Button variant={isEditing ? "outline" : "default"} size="sm" />}
        >
          {isEditing ? <PencilIcon data-icon="inline-start" /> : <PlusIcon data-icon="inline-start" />}
          {isEditing ? COMMON_MESSAGES.EDIT : COMMON_MESSAGES.CREATE}
        </SheetTrigger>
      )}
      <SheetContent side="right" size="content" showCloseButton={!isPending}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            {isEditing
              ? STUDENT_FORM_MESSAGES.EDIT_DESCRIPTION
              : STUDENT_FORM_MESSAGES.CREATE_DESCRIPTION}
          </SheetDescription>
        </SheetHeader>

        {isLoadingStudent ? (
          <SheetBody>
            <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status" aria-live="polite">
              <LoaderCircleIcon className="size-4 animate-spin" aria-hidden="true" />
              {STUDENT_FORM_MESSAGES.LOADING_DETAILS}
            </p>
          </SheetBody>
        ) : (
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={form.handleSubmit(handleSubmit)}
          >
            <SheetBody>
              {actionError && (
                <Alert variant="destructive">
                  <AlertCircleIcon />
                  <AlertTitle>{STUDENT_FORM_MESSAGES.DESTRUCTIVE_ALERT_TITLE}</AlertTitle>
                  <AlertDescription>{actionError}</AlertDescription>
                </Alert>
              )}

              <FieldGroup>
                <Controller
                  control={form.control}
                  name="branch_id"
                  rules={{
                    validate: (value) =>
                      isEditing ||
                      hasActiveBranch(branches, value) ||
                      STUDENT_FORM_MESSAGES.ACTIVE_BRANCH_REQUIRED,
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={Boolean(fieldState.error)}>
                      <FieldLabel htmlFor={branchFieldId}>{PRODUCT_TERMS.BRANCH}</FieldLabel>
                      {isEditing ? (
                        <Input
                          id={branchFieldId}
                          value={
                            branches.find(
                              (branch) =>
                                branch.id ===
                                (contextBranchId ?? lockedBranchId ?? field.value)
                            )?.name ?? STUDENT_FORM_MESSAGES.EDIT_BRANCH_UNAVAILABLE
                          }
                          disabled
                          readOnly
                        />
                      ) : lockedBranchId ? (
                        <Input
                          id={branchFieldId}
                          value={branches.find((b) => b.id === lockedBranchId)?.name ?? lockedBranchId}
                          disabled
                          readOnly
                        />
                      ) : (
                        <Select
                          value={field.value}
                          onValueChange={(value) => {
                            if (value) {
                              field.onChange(value)
                            }
                          }}
                          disabled={isPending}
                        >
                          <SelectTrigger
                            id={branchFieldId}
                            className="w-full"
                            aria-describedby={fieldState.error ? `${branchFieldId}-error` : undefined}
                            aria-invalid={Boolean(fieldState.error)}
                          >
                            <SelectValue placeholder={STUDENT_FORM_MESSAGES.ACTIVE_BRANCH_PLACEHOLDER} />
                          </SelectTrigger>
                          <SelectContent>
                            {branches.map((branch) => (
                              <SelectItem key={branch.id} value={branch.id}>
                                {branch.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      <FieldError id={`${branchFieldId}-error`} errors={[fieldState.error]} />
                    </Field>
                  )}
                />

                <Field data-invalid={Boolean(errors.first_name)}>
                  <FieldLabel htmlFor={firstNameId}>{STUDENT_FORM_MESSAGES.FIRST_NAME_LABEL}</FieldLabel>
                  <Input
                    id={firstNameId}
                    aria-describedby={errors.first_name ? `${firstNameId}-error` : undefined}
                    aria-invalid={Boolean(errors.first_name)}
                    disabled={isPending}
                    {...form.register("first_name", {
                      required: STUDENT_MESSAGES.FIRST_NAME_REQUIRED,
                      maxLength: { value: 100, message: STUDENT_MESSAGES.FIRST_NAME_MAX_LENGTH },
                    })}
                  />
                  <FieldError id={`${firstNameId}-error`} errors={[errors.first_name]} />
                </Field>

                <Field data-invalid={Boolean(errors.surname)}>
                  <FieldLabel htmlFor={surnameId}>{STUDENT_FORM_MESSAGES.SURNAME_LABEL}</FieldLabel>
                  <Input
                    id={surnameId}
                    aria-describedby={errors.surname ? `${surnameId}-error` : undefined}
                    aria-invalid={Boolean(errors.surname)}
                    disabled={isPending}
                    {...form.register("surname", {
                      required: STUDENT_MESSAGES.SURNAME_REQUIRED,
                      maxLength: { value: 100, message: STUDENT_MESSAGES.SURNAME_MAX_LENGTH },
                    })}
                  />
                  <FieldError id={`${surnameId}-error`} errors={[errors.surname]} />
                </Field>

                {/* Non-blocking duplicate-name warning: creating stays allowed. */}
                {!isEditing && duplicateMatches.length > 0 && (
                  <Alert aria-live="polite" data-testid="duplicate-name-warning">
                    <TriangleAlertIcon />
                    <AlertDescription>
                      <p>{STUDENT_FORM_MESSAGES.DUPLICATE_NAME_WARNING}</p>
                      <ul className="mt-1 flex flex-col gap-1">
                        {duplicateMatches.map((match) => (
                          <li key={match.id}>
                            <a
                              href={`/dashboard/students/${match.id}?branch=${lockedBranchId ?? watchedBranchId}`}
                              target="_blank"
                              rel="noopener"
                            >
                              {match.first_name} {match.surname}
                              {" — "}
                              {match.national_id ?? STUDENT_MISSING_DATA_MESSAGES.NOT_PROVIDED}
                              {!match.is_active &&
                                ` (${STUDENT_FORM_MESSAGES.DUPLICATE_NAME_INACTIVE})`}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}

                <Field data-invalid={Boolean(errors.national_id)}>
                  <FieldLabel htmlFor={nationalId}>{STUDENT_FORM_MESSAGES.NATIONAL_ID_OPTIONAL_LABEL}</FieldLabel>
                  <Input
                    id={nationalId}
                    aria-describedby={errors.national_id ? `${nationalId}-error` : `${nationalId}-hint`}
                    aria-invalid={Boolean(errors.national_id)}
                    disabled={isPending}
                    {...form.register("national_id", {
                      maxLength: { value: 30, message: STUDENT_MESSAGES.NATIONAL_ID_MAX_LENGTH },
                    })}
                  />
                  <FieldDescription id={`${nationalId}-hint`}>
                    {STUDENT_FORM_MESSAGES.OPTIONAL_FIELD_HINT}
                  </FieldDescription>
                  <FieldError id={`${nationalId}-error`} errors={[errors.national_id]} />
                </Field>

                <Field data-invalid={Boolean(errors.email)}>
                  <FieldLabel htmlFor={emailId}>{STUDENT_FORM_MESSAGES.EMAIL_OPTIONAL_LABEL}</FieldLabel>
                  <Input
                    id={emailId}
                    type="email"
                    aria-describedby={errors.email ? `${emailId}-error` : `${emailId}-hint`}
                    aria-invalid={Boolean(errors.email)}
                    disabled={isPending}
                    {...form.register("email", {
                      pattern: { value: /^\S+@\S+\.\S+$/, message: STUDENT_MESSAGES.INVALID_EMAIL },
                    })}
                  />
                  <FieldDescription id={`${emailId}-hint`}>
                    {STUDENT_FORM_MESSAGES.OPTIONAL_FIELD_HINT}
                  </FieldDescription>
                  <FieldError id={`${emailId}-error`} errors={[errors.email]} />
                </Field>

                <Field data-invalid={Boolean(errors.phone)}>
                  <FieldLabel htmlFor={phoneId}>{STUDENT_FORM_MESSAGES.PHONE_OPTIONAL_LABEL}</FieldLabel>
                  <Input
                    id={phoneId}
                    type="tel"
                    maxLength={30}
                    aria-describedby={errors.phone ? `${phoneId}-error` : `${phoneId}-hint`}
                    aria-invalid={Boolean(errors.phone)}
                    disabled={isPending}
                    {...form.register("phone", {
                      maxLength: { value: 30, message: STUDENT_MESSAGES.PHONE_MAX_LENGTH },
                    })}
                  />
                  <FieldDescription id={`${phoneId}-hint`}>
                    {STUDENT_FORM_MESSAGES.OPTIONAL_FIELD_HINT}
                  </FieldDescription>
                  <FieldError id={`${phoneId}-error`} errors={[errors.phone]} />
                </Field>

                <Field data-invalid={Boolean(errors.date_of_birth)}>
                  <FieldLabel htmlFor={dateOfBirthId}>{STUDENT_FORM_MESSAGES.DATE_OF_BIRTH_OPTIONAL_LABEL}</FieldLabel>
                  <Input
                    id={dateOfBirthId}
                    type="date"
                    max={getTodayString()}
                    aria-describedby={errors.date_of_birth ? `${dateOfBirthId}-error` : `${dateOfBirthId}-hint`}
                    aria-invalid={Boolean(errors.date_of_birth)}
                    disabled={isPending}
                    {...form.register("date_of_birth", {
                      pattern: { value: /^\d{4}-\d{2}-\d{2}$/, message: STUDENT_FORM_MESSAGES.DATE_OF_BIRTH_INVALID },
                    })}
                  />
                  <FieldDescription id={`${dateOfBirthId}-hint`}>
                    {STUDENT_FORM_MESSAGES.OPTIONAL_FIELD_HINT}
                  </FieldDescription>
                  <FieldError id={`${dateOfBirthId}-error`} errors={[errors.date_of_birth]} />
                </Field>

                {/* Discipline enrollment — create mode only */}
                {!isEditing && disciplines.length > 0 && (
                  <>
                    <Controller
                      control={form.control}
                      name="discipline_ids"
                      rules={{
                        validate: (value) =>
                          value.length >= 1 || ENROLLMENT_MESSAGES.MIN_ONE_DISCIPLINE,
                      }}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={Boolean(fieldState.error)}>
                          <FieldLabel>{ENROLLMENT_MESSAGES.DISCIPLINES_LABEL}</FieldLabel>
                          <div className="flex flex-col gap-2" role="group" aria-label={ENROLLMENT_MESSAGES.DISCIPLINES_LABEL}>
                            {disciplines.map((discipline) => {
                              const isChecked = field.value.includes(discipline.id)
                              return (
                                <label
                                  key={discipline.id}
                                  className="flex items-center gap-2 text-sm"
                                >
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={(checked) => {
                                      const next = checked
                                        ? [...field.value, discipline.id]
                                        : field.value.filter((id) => id !== discipline.id)
                                      field.onChange(next)
                                    }}
                                    disabled={isPending}
                                  />
                                  {discipline.name}
                                </label>
                              )
                            })}
                          </div>
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />

                    <Field data-invalid={Boolean(errors.enrolled_at)}>
                      <FieldLabel htmlFor={enrolledAtId}>{ENROLLMENT_MESSAGES.ENROLLED_AT_LABEL}</FieldLabel>
                      <Input
                        id={enrolledAtId}
                        type="date"
                        max={getTodayString()}
                        aria-describedby={errors.enrolled_at ? `${enrolledAtId}-error` : undefined}
                        aria-invalid={Boolean(errors.enrolled_at)}
                        disabled={isPending}
                        {...form.register("enrolled_at")}
                      />
                      <FieldError id={`${enrolledAtId}-error`} errors={[errors.enrolled_at]} />
                    </Field>

                    <Controller
                      control={form.control}
                      name="billing_mode"
                      render={({ field }) => (
                        <Field>
                          <FieldLabel htmlFor={billingModeId}>
                            {ENROLLMENT_MESSAGES.BILLING_MODE_LABEL}
                          </FieldLabel>
                          <div
                            id={billingModeId}
                            role="radiogroup"
                            aria-label={ENROLLMENT_MESSAGES.BILLING_MODE_LABEL}
                            className="flex flex-col gap-2"
                          >
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="radio"
                                name={`${billingModeId}-billing-mode`}
                                value="monthly"
                                className="accent-primary"
                                checked={field.value === "monthly"}
                                onChange={() => field.onChange("monthly")}
                                disabled={isPending}
                              />
                              {ENROLLMENT_MESSAGES.BILLING_MODE_MONTHLY}
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="radio"
                                name={`${billingModeId}-billing-mode`}
                                value="per_class"
                                className="accent-primary"
                                checked={field.value === "per_class"}
                                onChange={() => field.onChange("per_class")}
                                disabled={isPending}
                              />
                              {ENROLLMENT_MESSAGES.BILLING_MODE_PER_CLASS}
                            </label>
                          </div>
                        </Field>
                      )}
                    />
                  </>
                )}
              </FieldGroup>
            </SheetBody>

            <SheetFooter>
              <SheetClose render={<Button type="button" variant="outline" disabled={isPending} />}>
                {COMMON_MESSAGES.CANCEL}
              </SheetClose>
              <Button type="submit" disabled={isPending}>
                {form.formState.isSubmitting ? STUDENT_FORM_MESSAGES.SAVING : submitLabel}
              </Button>
            </SheetFooter>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}
