import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle2, MessageSquare, Facebook, Twitter, Linkedin, Instagram, Calendar, HelpCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactSection() {
  const { toast } = useToast();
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

  const handleClickOutsideOptional = () => {
    if (showOptional && !formData.phone && !formData.company && !formData.service) {
      setShowOptional(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.privacy) newErrors.privacy = "You must accept the privacy policy";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please check the form for errors.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log("Form submitted:", formData);
    setIsSubmitting(false);
    setSubmitted(true);
    
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "", privacy: false });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    { icon: Mail, label: "Email Us", value: "hello@erisu.com", link: "mailto:hello@erisu.com" },
    { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567", link: "tel:+15551234567" },
    { icon: MapPin, label: "Visit Us", value: "Remote First - Available Globally", link: "#" },
    { icon: Clock, label: "Business Hours", value: "Mon-Fri: 9AM - 6PM EST", link: "#" },
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#", color: "hover:text-blue-600" },
    { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-sky-500" },
    { icon: Linkedin, label: "LinkedIn", href: "#", color: "hover:text-blue-700" },
    { icon: Instagram, label: "Instagram", href: "#", color: "hover:text-pink-600" },
  ];

  const services = [
    "Business Consulting",
    "Digital Transformation",
    "Training & Development",
    "Technology Solutions",
    "Process Optimization",
    "Other / Not Sure"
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
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your journey with us? We'd love to hear from you.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MessageSquare className="h-4 w-4 text-primary" />
            <span className="font-medium">We respond within 24 hours</span>
          </div>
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
                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. We'll get back to you soon.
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
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`h-10 ${errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder="John Doe"
                        data-testid="input-name"
                      />
                      {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`h-10 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder="john@example.com"
                        data-testid="input-email"
                      />
                      {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-sm font-medium">
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <Textarea
                        id="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`resize-none ${errors.message ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        placeholder="Tell us about your needs..."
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
                              Optional Information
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
                            onBlur={handleClickOutsideOptional}
                          >
                            <div className="flex items-center justify-between pb-2 border-b">
                              <span className="text-sm font-medium text-muted-foreground">Optional Information</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={handleOptionalToggle}
                                className="h-7 text-xs"
                              >
                                Hide
                              </Button>
                            </div>

                            {/* Phone */}
                            <div className="space-y-1.5">
                              <label htmlFor="phone" className="text-sm font-medium text-muted-foreground">
                                Phone Number
                              </label>
                              <Input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="h-10"
                                placeholder="+1 (555) 123-4567"
                                data-testid="input-phone"
                              />
                            </div>

                            {/* Company */}
                            <div className="space-y-1.5">
                              <label htmlFor="company" className="text-sm font-medium text-muted-foreground">
                                Company / Organization
                              </label>
                              <Input
                                id="company"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                className="h-10"
                                placeholder="Your company name"
                                data-testid="input-company"
                              />
                            </div>

                            {/* Service */}
                            <div className="space-y-1.5">
                              <label className="text-sm font-medium text-muted-foreground">
                                Service Interested In
                              </label>
                              <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                                <SelectTrigger className="w-full h-10" data-testid="select-service">
                                  <SelectValue placeholder="Select a service..." />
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
                        I agree to the <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Privacy Policy</a> and consent to being contacted
                      </label>
                    </div>
                    {errors.privacy && <p className="text-xs text-red-500 pl-7">{errors.privacy}</p>}

                    {/* Security Note */}
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="h-3 w-3 text-primary" />
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        All of your information is secured and not publicly available to anyone other than us.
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
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5 mr-2" />
                          Send Message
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
              <h3 className="text-2xl font-bold">Contact Information</h3>
              <p className="text-muted-foreground">
                Multiple ways to reach us. Choose what works best for you.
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
                <h4 className="font-semibold text-lg">Quick Response Guaranteed</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                We value your time. Expect a response within 24 hours on business days. Urgent matters? Call us directly.
              </p>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h4 className="font-semibold">Follow Us</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`h-12 w-12 rounded-lg border bg-card flex items-center justify-center transition-colors ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <a href="#" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Calendar className="h-4 w-4" />
                  Schedule a Meeting
                </a>
                <a href="#" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <HelpCircle className="h-4 w-4" />
                  Frequently Asked Questions
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-64 rounded-xl overflow-hidden border bg-gradient-to-br from-primary/5 to-chart-2/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <MapPin className="h-12 w-12 mx-auto text-primary/30" />
                  <p className="text-sm text-muted-foreground">Remote First Company</p>
                  <p className="text-xs text-muted-foreground">Serving clients globally</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
