import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle2, MessageSquare, HelpCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactSection() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
    privacy: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleOptionalToggle = () => {
    if (showOptional) {
      // Check if optional fields are empty
      if (!formData.phone && !formData.company && !formData.service) {
        setShowOptional(false);
      } else {
        setShowOptional(false);
      }
    } else {
      setShowOptional(true);
    }
  };


  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = t("contact.form.errors.nameRequired");
    if (!formData.email.trim()) newErrors.email = t("contact.form.errors.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = t("contact.form.errors.emailInvalid");
    if (!formData.message.trim()) newErrors.message = t("contact.form.errors.messageRequired");
    if (!formData.privacy) newErrors.privacy = t("contact.form.errors.privacyRequired");
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: t("contact.form.validationError"),
        description: t("contact.form.validationMessage"),
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setIsSubmitting(false);
      setSubmitted(true);
      
      toast({
        title: t("contact.form.successTitle"),
        description: data.message || t("contact.form.successMessage"),
      });

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "", privacy: false });
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      setIsSubmitting(false);
      toast({
        title: t("contact.form.failedTitle"),
        description: error instanceof Error ? error.message : t("contact.form.failedMessage"),
        variant: "destructive",
      });
    }
  };

  const contactInfo = [
    { icon: Mail, label: t("contact.info.email"), value: "info@erisu.eu", link: "mailto:info@erisu.eu" },
    { icon: MapPin, label: t("contact.info.location"), value: t("contact.info.locationText"), link: "#" },
    { icon: Clock, label: t("contact.info.hours"), value: t("contact.info.hoursText"), link: "#" },
  ];

  const services = [
    t("contact.services.consulting"),
    t("contact.services.digital"),
    t("contact.services.website"),
    t("contact.services.modernization"),
    t("contact.services.other"),
  ];

  return (
    <section className="relative py-20 px-6 lg:px-8 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent" data-testid="text-contact-heading">
            {t("contact.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-card border rounded-2xl p-6 shadow-xl backdrop-blur-sm max-w-md mx-auto lg:mx-0">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto mb-4" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">{t("contact.form.successTitle")}</h3>
                    <p className="text-muted-foreground">
                      {t("contact.form.successMessage")}
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-sm font-medium">
                        {t("contact.form.name")} <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`h-10 ${errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder={t("contact.form.namePlaceholder")}
                        data-testid="input-name"
                      />
                      {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-medium">
                        {t("contact.form.email")} <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`h-10 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder={t("contact.form.emailPlaceholder")}
                        data-testid="input-email"
                      />
                      {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-sm font-medium">
                        {t("contact.form.message")} <span className="text-red-500">*</span>
                      </label>
                      <Textarea
                        id="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`resize-none ${errors.message ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder={t("contact.form.messagePlaceholder")}
                        data-testid="input-message"
                      />
                      {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
                    </div>

                    {/* Optional Fields Section */}
                    <div className="pt-2">
                      <AnimatePresence mode="wait">
                        {!showOptional ? (
                          <motion.div
                            key="button"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Button
                              type="button"
                              variant="outline"
                              onClick={handleOptionalToggle}
                              className="w-full h-10 text-sm border-dashed hover:border-solid hover:bg-primary/5"
                            >
                              <HelpCircle className="h-4 w-4 mr-2" />
                              {t("contact.form.optionalInfo")}
                            </Button>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="fields"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="space-y-4 overflow-hidden"
                          >
                            <div className="flex items-center justify-between pb-2 border-b">
                              <span className="text-sm font-medium text-muted-foreground">{t("contact.form.optionalInfo")}</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={handleOptionalToggle}
                                className="h-7 text-xs"
                              >
                                {t("contact.form.hide")}
                              </Button>
                            </div>

                            {/* Phone */}
                            <div className="space-y-1.5">
                              <label htmlFor="phone" className="text-sm font-medium text-muted-foreground">
                                {t("contact.form.phoneLabel")}
                              </label>
                              <Input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="h-10"
                                placeholder={t("contact.form.phonePlaceholder")}
                                data-testid="input-phone"
                              />
                            </div>

                            {/* Company */}
                            <div className="space-y-1.5">
                              <label htmlFor="company" className="text-sm font-medium text-muted-foreground">
                                {t("contact.form.companyLabel")}
                              </label>
                              <Input
                                id="company"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                className="h-10"
                                placeholder={t("contact.form.companyPlaceholder")}
                                data-testid="input-company"
                              />
                            </div>

                            {/* Service */}
                            <div className="space-y-1.5">
                              <label className="text-sm font-medium text-muted-foreground">
                                {t("contact.form.serviceLabel")}
                              </label>
                              <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                                <SelectTrigger className="w-full h-10" data-testid="select-service">
                                  <SelectValue placeholder={t("contact.form.serviceSelect")} />
                                </SelectTrigger>
                                <SelectContent>
                                  {services.map((service) => (
                                    <SelectItem key={service} value={service}>
                                      {service}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Privacy Policy */}
                    <div className="flex items-start gap-2.5 pt-2">
                      <Checkbox
                        id="privacy"
                        checked={formData.privacy}
                        onCheckedChange={(checked) => setFormData({ ...formData, privacy: checked as boolean })}
                        className={`mt-0.5 ${errors.privacy ? "border-red-500" : ""}`}
                        data-testid="checkbox-privacy"
                      />
                      <label htmlFor="privacy" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                        {t("contact.form.privacyText")} <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">{t("contact.form.privacyLink")}</a> {t("contact.form.privacyConsent")}
                      </label>
                    </div>
                    {errors.privacy && <p className="text-xs text-red-500 pl-7">{errors.privacy}</p>}

                    {/* Security Note */}
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="h-3 w-3 text-primary" />
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {t("contact.form.securityNote")}
                      </p>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-11 text-base font-semibold bg-gradient-to-r from-primary to-chart-2 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                      data-testid="button-submit"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          {t("contact.form.sending")}
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5 mr-2" />
                          {t("contact.form.submit")}
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Methods */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">{t("contact.info.title")}</h3>
              <p className="text-muted-foreground">
                {t("contact.info.description")}
              </p>
              
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.link}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-start gap-4 p-4 rounded-xl border bg-card hover:shadow-lg transition-all duration-300 group"
                    data-testid={`contact-info-${index}`}
                  >
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-primary transition-colors">{item.label}</div>
                      <div className="text-sm text-muted-foreground">{item.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-chart-2/10 border border-primary/20">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="h-6 w-6 text-primary" />
                <h4 className="font-semibold text-lg">{t("contact.info.responseTitle")}</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("contact.info.responseText")}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
