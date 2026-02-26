"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

// Build schema from config
const funnelFields = siteConfig.funnelFormFields;
const schemaShape: Record<string, z.ZodTypeAny> = {};
funnelFields.forEach((field) => {
  if (field.type === "email") {
    schemaShape[field.name] = field.required
      ? z.string().min(1, "Email required").email("Valid email required")
      : z.union([z.string().email(), z.literal("")]);
  } else if (field.type === "url") {
    schemaShape[field.name] = field.required
      ? z.string().min(1, "Store URL required").url("Valid URL required")
      : z.union([z.string().url(), z.literal("")]);
  } else if (field.type === "select") {
    schemaShape[field.name] = z.string().optional();
  } else if (field.type === "textarea") {
    schemaShape[field.name] = field.required
      ? z.string().min(10, "Please provide more detail")
      : z.string().optional();
  } else {
    schemaShape[field.name] = field.required
      ? z.string().min(2, `${field.label} is required`)
      : z.string().optional();
  }
});

const formSchema = z.object(schemaShape);
type FormData = z.infer<typeof formSchema>;

interface FunnelFormProps {
  formTitle?: string;
  formDescription?: string;
  ctaButtonLabel?: string;
}

export function FunnelForm({
  formTitle,
  formDescription,
  ctaButtonLabel,
}: FunnelFormProps = {}) {
  const [submitted, setSubmitted] = useState(false);
  const utmRef = useRef<Record<string, string>>({});
  const config = siteConfig.funnel;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utmRef.current = {
      utm_source: params.get("utm_source") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
      utm_content: params.get("utm_content") ?? "",
      campaign: params.get("campaign") ?? "",
      ad_set: params.get("ad_set") ?? params.get("adset") ?? "",
      ad_name: params.get("ad_name") ?? params.get("adname") ?? "",
    };
  }, []);
  const title = formTitle ?? config.formTitle;
  const description = formDescription ?? config.formDescription;
  const buttonLabel = ctaButtonLabel ?? config.ctaButtonLabel;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch("/api/funnel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...utmRef.current }),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      alert("There was an error submitting. Please try again.");
    }
  };

  return (
    <Card className="glass border-border/30">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-foreground/60">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <h3 className="font-display text-2xl mb-2">Thank You!</h3>
            <p className="text-foreground/60">
              We&apos;ve received your request and will be in touch soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {siteConfig.funnelFormFields.map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name} className="text-foreground/80">
                  {field.label} {field.required && "*"}
                </Label>
                {field.type === "textarea" ? (
                  <Textarea
                    id={field.name}
                    {...register(field.name)}
                    placeholder={field.placeholder}
                    rows={4}
                    className={`bg-secondary/30 border-border/30 focus:border-primary ${
                      errors[field.name] ? "border-destructive" : ""
                    }`}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={field.name}
                    {...register(field.name)}
                    className="w-full h-10 rounded-md border border-border/30 bg-secondary/30 px-3 text-foreground focus:border-primary focus:outline-none"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    id={field.name}
                    type={field.type}
                    {...register(field.name)}
                    placeholder={field.placeholder}
                    className={`bg-secondary/30 border-border/30 focus:border-primary ${
                      errors[field.name] ? "border-destructive" : ""
                    }`}
                  />
                )}
                {errors[field.name] && (
                  <p className="text-sm text-destructive">
                    {errors[field.name]?.message as string}
                  </p>
                )}
              </div>
            ))}

            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full bg-primary hover:bg-primary/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  {buttonLabel}
                  <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
