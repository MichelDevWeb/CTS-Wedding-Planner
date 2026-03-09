import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle2, Loader2, PartyPopper } from "lucide-react"
import { rsvpSchema, type RSVPInput } from "@/lib/validators/guest"
import { submitRSVP } from "@/src/lib/api/invitations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

type RSVPFormProps = {
  invitationId: string
}

export const RSVPForm = ({ invitationId }: RSVPFormProps) => {
  const [submitted, setSubmitted] = useState(false)
  const [attending, setAttending] = useState<boolean | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RSVPInput>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      invitationId,
      guestName: "",
      attending: true,
      plusOne: false,
      dietary: "",
      message: "",
    },
  })

  const handleFormSubmit = async (data: RSVPInput) => {
    try {
      await submitRSVP({
        invitation_id: data.invitationId,
        guest_name: data.guestName,
        attending: data.attending,
        plus_one: data.plusOne,
        dietary: data.dietary,
        message: data.message,
      })
      setSubmitted(true)
    } catch {
      // Error handled silently for public form
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-emerald-100">
          <PartyPopper className="size-8 text-emerald-600" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold text-stone-800">
          Thank you for your RSVP!
        </h3>
        <p className="mt-2 text-sm text-stone-500">
          {attending
            ? "We can't wait to celebrate with you!"
            : "We'll miss you! Thank you for letting us know."}
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-5"
      aria-label="RSVP form"
    >
      <div>
        <Label htmlFor="rsvp-name" className="text-sm text-stone-700">
          Your Name
        </Label>
        <Input
          id="rsvp-name"
          {...register("guestName")}
          placeholder="Enter your full name"
          className="mt-1"
          aria-label="Your name"
          aria-invalid={!!errors.guestName}
        />
        {errors.guestName && (
          <p className="mt-1 text-xs text-red-500" role="alert">
            {errors.guestName.message}
          </p>
        )}
      </div>

      <div>
        <Label className="mb-2 block text-sm text-stone-700">
          Will you be attending?
        </Label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              setAttending(true)
              setValue("attending", true)
            }}
            tabIndex={0}
            aria-label="Yes, I will attend"
            aria-pressed={attending === true}
            className={`flex-1 rounded-lg border-2 py-3 text-sm font-medium transition-colors ${
              attending === true
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-stone-200 text-stone-600 hover:border-stone-300"
            }`}
          >
            <CheckCircle2
              className="mx-auto mb-1 size-5"
              aria-hidden="true"
            />
            Joyfully Accept
          </button>
          <button
            type="button"
            onClick={() => {
              setAttending(false)
              setValue("attending", false)
            }}
            tabIndex={0}
            aria-label="No, I will not attend"
            aria-pressed={attending === false}
            className={`flex-1 rounded-lg border-2 py-3 text-sm font-medium transition-colors ${
              attending === false
                ? "border-stone-500 bg-stone-50 text-stone-700"
                : "border-stone-200 text-stone-600 hover:border-stone-300"
            }`}
          >
            Respectfully Decline
          </button>
        </div>
      </div>

      {attending && (
        <>
          <div className="flex items-center gap-2">
            <Checkbox
              id="rsvp-plus-one"
              onCheckedChange={(checked) =>
                setValue("plusOne", checked === true)
              }
              aria-label="Bringing a plus one"
            />
            <Label
              htmlFor="rsvp-plus-one"
              className="text-sm text-stone-700 cursor-pointer"
            >
              I&apos;ll be bringing a plus one
            </Label>
          </div>

          <div>
            <Label htmlFor="rsvp-dietary" className="text-sm text-stone-700">
              Dietary Restrictions
            </Label>
            <Input
              id="rsvp-dietary"
              {...register("dietary")}
              placeholder="e.g., Vegetarian, Gluten-free"
              className="mt-1"
              aria-label="Dietary restrictions"
            />
          </div>
        </>
      )}

      <div>
        <Label htmlFor="rsvp-message" className="text-sm text-stone-700">
          Message for the Couple (optional)
        </Label>
        <Textarea
          id="rsvp-message"
          {...register("message")}
          placeholder="Write a message..."
          className="mt-1"
          rows={3}
          aria-label="Message for the couple"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || attending === null}
        className="w-full bg-amber-600 hover:bg-amber-700"
        aria-label="Submit RSVP"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          "Submit RSVP"
        )}
      </Button>
    </form>
  )
}
