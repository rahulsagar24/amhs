"use client";

import { useState } from "react";

import { Reveal } from "@/components/site/motion";
import { Photo } from "@/components/site/photo";
import { SectionHeading } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  CheckCircle2Icon,
  LoaderCircleIcon,
  PhoneIcon,
  SendIcon,
} from "lucide-react";

const classOptions = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
];

const faqs = [
  {
    question: "Which classes can apply?",
    answer:
      "Admissions are available from Nursery through Class X, subject to seat availability.",
  },
  {
    question: "What is the first step?",
    answer:
      "Call the school office, visit the school, or send an enquiry here. The office will guide you through the next steps.",
  },
  {
    question: "Which curriculum does the school follow?",
    answer:
      "Alpha Model High School follows the SSC (Secondary School Certificate) Board curriculum.",
  },
  {
    question: "When can I contact the school?",
    answer: `The school office is available ${site.hours}, Monday to Sunday. Call or WhatsApp for current seat availability and admission details.`,
  },
];

const initialForm = { name: "", phone: "", email: "", class: "", message: "" };

type FormState = typeof initialForm;
type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim())
    errors.name = "Please enter the parent or student name.";
  if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "")))
    errors.phone = "Please enter a valid 10-digit phone number.";
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address.";
  if (!form.class) errors.class = "Please choose a class.";
  if (form.message.trim().length < 10)
    errors.message = "Please add a short message (at least 10 characters).";
  return errors;
}

export function Admissions() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState("");

  const set =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      setErrors((errs) => ({ ...errs, [field]: undefined }));
      setSubmitError("");
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStatus("loading");
    setSubmitError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Could not send your enquiry.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Could not send your enquiry. Please call the school directly.",
      );
    }
  };

  const inputClasses = (field: keyof FormState) =>
    cn(
      "h-10 text-sm",
      errors[field] && "border-destructive dark:border-destructive/60",
    );

  return (
    <section id="admissions" className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Admissions"
            title="Admissions are open — begin with a conversation"
            description="We admit students to Nursery through Class X based on seat availability. There is no online admission portal — the first step is a call or a visit to the school office, and this form simply helps us prepare for that conversation."
          />
          <Reveal delay={0.15}>
            <Photo
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
              alt="Teacher helping students during a classroom lesson"
              placeholderLabel="Admissions and learning"
              className="mt-8 aspect-3/2"
            />
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                render={<a href={site.phoneHref} />}
                size="lg"
                className="h-12 px-6 text-sm"
              >
                <PhoneIcon /> Call {site.phone}
              </Button>
              <Button
                render={
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                size="lg"
                className="h-12 px-6 text-sm"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-8 text-xs/relaxed text-muted-foreground">
              Office hours: {site.hours}, Monday to Sunday. We will get back to
              you within the school day.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="border border-border bg-muted p-6 sm:p-8">
            {status === "success" ? (
              <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
                <span className="grid size-14 place-items-center bg-primary text-primary-foreground">
                  <CheckCircle2Icon className="size-7" aria-hidden />
                </span>
                <h3 className="font-heading text-lg font-semibold">
                  Thank you, {form.name.split(" ")[0] || "parent"}!
                </h3>
                <p className="max-w-sm text-sm/relaxed text-muted-foreground">
                  Your enquiry has been noted. Our office will call you at{" "}
                  <strong className="text-foreground">{form.phone}</strong> to
                  discuss admission to {form.class || "your class of choice"}.
                </p>
                <Button variant="outline" onClick={() => setStatus("idle")}>
                  Send another enquiry
                </Button>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-lg font-semibold">
                  Enquire about admission
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  All fields marked * are required.
                </p>
                {status === "error" && (
                  <p role="alert" className="mt-4 text-xs text-destructive">
                    {submitError}
                  </p>
                )}
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="mt-6 grid gap-4"
                >
                  <div className="grid gap-2">
                    <Label htmlFor="name">Parent / Student name *</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={set("name")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={inputClasses("name")}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="number"
                        inputMode="numeric"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="10-digit mobile number"
                        aria-invalid={!!errors.phone}
                        aria-describedby={
                          errors.phone ? "phone-error" : undefined
                        }
                        className={inputClasses("phone")}
                        autoComplete="tel"
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          role="alert"
                          className="text-xs text-destructive"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className={inputClasses("email")}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          role="alert"
                          className="text-xs text-destructive"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="class">Class interested in *</Label>
                    <select
                      id="class"
                      value={form.class}
                      onChange={set("class")}
                      aria-invalid={!!errors.class}
                      aria-describedby={
                        errors.class ? "class-error" : undefined
                      }
                      className={cn(
                        "h-10 w-full rounded-none border border-input bg-background px-2.5 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50",
                        errors.class && "border-destructive",
                        !form.class && "text-muted-foreground",
                      )}
                    >
                      <option value="">Select a class</option>
                      {classOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.class && (
                      <p
                        id="class-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.class}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={set("message")}
                      placeholder="e.g. I would like to know about admission to Nursery for the next academic year."
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={cn(
                        "min-h-24 text-sm",
                        errors.message && "border-destructive",
                      )}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "loading"}
                    className="mt-2 h-12 text-sm"
                  >
                    {status === "loading" ? (
                      <>
                        <LoaderCircleIcon className="animate-spin" /> Sending…
                      </>
                    ) : status === "error" ? (
                      <>
                        <SendIcon /> Try again
                      </>
                    ) : (
                      <>
                        <SendIcon /> Send enquiry
                      </>
                    )}
                  </Button>
                </form>
              </>
            )}
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-3xl px-4 sm:px-6 sm:mt-28">
        <SectionHeading
          eyebrow="Before you enquire"
          title="Common questions, answered clearly"
          description="If you still need help, call the school office and we will guide you through the details."
          className="mx-auto text-center"
        />
        <Accordion className="mt-8 border-y border-border">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="py-5 text-sm">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="pb-2 text-sm/relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
