'use client';

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().max(20, "Phone number must be less than 20 characters").optional(),
  subject: z.string().trim().min(1, "Subject is required").max(100, "Subject must be less than 100 characters"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = contactSchema.safeParse(formData);
    if (!validation.success) {
      const errors = validation.error.errors.map((err) => err.message).join(", ");
      toast({
        title: "Validation Error",
        description: errors,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("contact-form", {
        body: validation.data,
      });

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Message Sent",
        description: "We'll get back to you as soon as possible.",
      });

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      }, 3000);
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="py-14 md:py-20 border-b border-border/60">
          <div className="container max-w-4xl text-center">
            <span className="kicker-pill mb-4">9194 Tronson Road · Vernon, BC</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
              {t.contact.title}
            </h1>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Contact Information & Real Tronson Rd Map */}
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">{t.contact.getInTouch}</h2>

                <div className="glass-card p-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t.contact.address}</h3>
                      <p className="text-sm text-muted-foreground">
                        9194 Tronson Road
                        <br />
                        Vernon, BC V1H 1E2, Canada
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t.contact.phone}</h3>
                      <a
                        href="tel:+17787739915"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        +1 778-773-9915
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm mb-0.5">{t.contact.email}</h3>
                      <a
                        href="mailto:info@havenatdeerpark.com"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                      >
                        info@havenatdeerpark.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{t.contact.receptionHours}</h3>
                      <p className="text-sm text-muted-foreground">
                        Monday - Sunday: 24 hours
                        <br />
                        {t.contact.checkInTime}
                        <br />
                        {t.contact.checkOutTime}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-card shadow-lg">
                  <iframe
                    src="https://maps.google.com/maps?q=9194+Tronson+Road,+Vernon,+BC+V1H+1E2,+Canada&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="9194 Tronson Road, Vernon, BC V1H 1E2 Map"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-bold">{t.contact.sendMessage}</h2>

                <div className="glass-card p-6 sm:p-8">
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">{t.contact.fullName}</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Your name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">{t.contact.email}</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="you@example.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">{t.contact.phoneNumber}</Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+1 778-555-0100"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">{t.contact.subject}</Label>
                          <Input
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            placeholder="Reservation Inquiry"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">{t.contact.message}</Label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder={t.contact.howCanWeHelp}
                          className="w-full min-h-[150px] p-3 text-sm rounded-md border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full btn-primary" disabled={isSubmitting}>
                        <Send className="mr-2 h-4 w-4" />
                        {isSubmitting ? "Sending..." : t.contact.send}
                      </Button>
                    </form>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-emerald-500/15 rounded-full flex items-center justify-center mx-auto mb-5">
                        <Check className="h-8 w-8 text-emerald-500" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold mb-2">{t.contact.messageSent}</h3>
                      <p className="text-sm text-muted-foreground">{t.contact.thankYou}</p>
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <div className="relative flex items-center justify-center mb-4">
                    <div className="border-t border-border flex-grow" />
                    <span className="px-4 text-xs text-muted-foreground">{t.contact.orReachUs}</span>
                    <div className="border-t border-border flex-grow" />
                  </div>
                  <a
                    href="https://wa.me/17787739915"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold transition-transform hover:scale-105"
                    style={{ backgroundColor: "#25D366" }}
                  >
                    {t.contact.whatsappButton}
                  </a>
                  <p className="text-xs text-muted-foreground mt-2">{t.contact.whatsappHint}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-card/55 border-t border-border/60">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3">{t.contact.faq}</h2>
              <p className="text-sm sm:text-base text-muted-foreground">{t.contact.faqSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {["checkInOut", "parking", "pets", "grocery", "transfers", "amenities"].map((key) => (
                <div key={key} className="glass-card p-6">
                  <h3 className="font-serif text-xl font-bold mb-2">
                    {t.contact.questions[key as keyof typeof t.contact.questions].question}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t.contact.questions[key as keyof typeof t.contact.questions].answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
