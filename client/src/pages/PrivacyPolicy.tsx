import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto px-6 py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Privacy Policy
              </h1>
              <p className="text-sm text-muted-foreground italic mt-1">
                Effective Date: October 24, 2025 | Last Updated: October 24, 2025
              </p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <div className="bg-card border rounded-lg p-6 mb-8">
              <p className="text-muted-foreground">
                At <strong>Erisu</strong> ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or engage with us for website development and related services.
              </p>
              <p className="text-muted-foreground mt-4">
                By using our services or accessing our website, you agree to the collection and use of information in accordance with this Privacy Policy.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.1 Personal Information You Provide</h3>
              <p className="text-muted-foreground mb-3">We collect information that you voluntarily provide to us when you:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Request a quote or consultation</li>
                <li>Sign up for our services</li>
                <li>Contact us via forms, email, or phone</li>
                <li>Subscribe to our newsletter</li>
                <li>Create an account on our client portal</li>
              </ul>
              
              <p className="text-muted-foreground mb-3">This information may include:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Name and job title</li>
                <li>Company/organization name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Billing address</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Project requirements and specifications</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.2 Information Collected Automatically</h3>
              <p className="text-muted-foreground mb-3">When you visit our website, we automatically collect certain information about your device, including:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Referring website</li>
                <li>Pages viewed and time spent on pages</li>
                <li>Click patterns and website navigation</li>
                <li>Date and time of visit</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.3 Cookies and Tracking Technologies</h3>
              <p className="text-muted-foreground mb-4">We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-3">We use the collected information for various purposes:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Service Delivery:</strong> To provide, maintain, and improve our website development services</li>
                <li><strong>Communication:</strong> To respond to inquiries, provide customer support, and send project updates</li>
                <li><strong>Contract Fulfillment:</strong> To manage projects, process payments, and deliver completed websites</li>
                <li><strong>Marketing:</strong> To send promotional materials, newsletters, and service updates (with your consent)</li>
                <li><strong>Analytics:</strong> To analyze website usage and improve user experience</li>
                <li><strong>Legal Compliance:</strong> To comply with legal obligations and protect our rights</li>
                <li><strong>Security:</strong> To detect, prevent, and address technical issues and protect against fraudulent activity</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Share Your Information</h2>
              <p className="text-muted-foreground mb-4">We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.1 Service Providers</h3>
              <p className="text-muted-foreground mb-3">We may share your information with third-party service providers who assist us in:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Web hosting and cloud storage</li>
                <li>Payment processing</li>
                <li>Email delivery</li>
                <li>Analytics and performance monitoring</li>
                <li>Customer relationship management</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.2 Business Partners</h3>
              <p className="text-muted-foreground mb-4">With your consent, we may share information with trusted business partners for collaborative projects or joint services.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.3 Legal Requirements</h3>
              <p className="text-muted-foreground mb-4">We may disclose your information if required to do so by law or in response to valid requests by public authorities.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.4 Business Transfers</h3>
              <p className="text-muted-foreground mb-4">In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Security</h2>
              <p className="text-muted-foreground mb-3">We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>SSL encryption for data transmission</li>
                <li>Secure password requirements and authentication protocols</li>
                <li>Regular security audits and updates</li>
                <li>Limited access to personal information on a need-to-know basis</li>
                <li>Secure backup systems</li>
              </ul>
              <p className="text-muted-foreground">However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your personal information, we cannot guarantee absolute security.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Retention</h2>
              <p className="text-muted-foreground mb-3">We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. Typical retention periods include:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Client project data:</strong> 3 years after project completion</li>
                <li><strong>Financial records:</strong> 7 years as required by law</li>
                <li><strong>Marketing communications:</strong> Until you unsubscribe</li>
                <li><strong>Website analytics:</strong> 26 months</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Rights and Choices</h2>
              <p className="text-muted-foreground mb-4">Depending on your location, you may have the following rights regarding your personal information:</p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6.1 Access and Portability</h3>
              <p className="text-muted-foreground mb-4">You have the right to request access to the personal information we hold about you and receive it in a portable format.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6.2 Correction</h3>
              <p className="text-muted-foreground mb-4">You can request that we correct any inaccurate or incomplete personal information.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6.3 Deletion</h3>
              <p className="text-muted-foreground mb-4">You may request that we delete your personal information, subject to certain legal exceptions.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6.4 Opt-Out</h3>
              <p className="text-muted-foreground mb-4">You can opt-out of receiving marketing communications from us by clicking the "unsubscribe" link in emails or contacting us directly.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6.5 Do Not Track</h3>
              <p className="text-muted-foreground mb-4">We do not currently respond to Do Not Track browser signals.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Third-Party Websites</h2>
              <p className="text-muted-foreground">Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">8. Children's Privacy</h2>
              <p className="text-muted-foreground">Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children under 16. If you become aware that a child has provided us with personal information, please contact us, and we will take steps to delete such information.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">9. International Data Transfers</h2>
              <p className="text-muted-foreground">Your information may be transferred to and maintained on servers located outside of your jurisdiction. By using our services, you consent to such transfers. We ensure that appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">10. California Privacy Rights</h2>
              <p className="text-muted-foreground mb-3">If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>The right to know what personal information we collect, use, and disclose</li>
                <li>The right to delete your personal information</li>
                <li>The right to opt-out of the sale of personal information (we do not sell personal information)</li>
                <li>The right to non-discrimination for exercising your privacy rights</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">11. GDPR Compliance (European Users)</h2>
              <p className="text-muted-foreground mb-3">If you are located in the European Economic Area (EEA), you have additional rights under the General Data Protection Regulation (GDPR):</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Legal Basis:</strong> We process your personal information based on legitimate interests, consent, or contract fulfillment</li>
                <li><strong>Data Protection Officer:</strong> You may contact our data protection team for any privacy concerns</li>
                <li><strong>Right to Restrict:</strong> You can request restriction of processing of your personal information</li>
                <li><strong>Right to Object:</strong> You can object to processing based on legitimate interests</li>
                <li><strong>Right to Complain:</strong> You have the right to lodge a complaint with your local data protection authority</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">12. Updates to This Privacy Policy</h2>
              <p className="text-muted-foreground mb-3">We may update our Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Posting the new Privacy Policy on this page</li>
                <li>Updating the "Last Updated" date at the top of this policy</li>
                <li>Sending an email notification for significant changes</li>
              </ul>
              <p className="text-muted-foreground">We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">13. Contact Information</h2>
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Questions About This Privacy Policy?</h3>
                <p className="text-muted-foreground">If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <a href="mailto:privacy@erisu.com" className="text-sm text-primary hover:underline">privacy@erisu.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <a href="tel:+15551234567" className="text-sm text-muted-foreground">+1 (555) 123-4567</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">Based in Estonia, Available Globally</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-3 border-t">
                  <p className="text-sm font-medium">Data Protection Officer</p>
                  <a href="mailto:dpo@erisu.com" className="text-sm text-primary hover:underline">dpo@erisu.com</a>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">14. Consent</h2>
              <p className="text-muted-foreground">By using our website and services, you hereby consent to our Privacy Policy and agree to its terms. If you do not agree with this policy, please do not use our services or provide us with your personal information.</p>
            </section>

            <div className="text-center pt-8 mt-8 border-t">
              <p className="text-sm text-muted-foreground">
                © 2025 Erisu. All rights reserved.
              </p>
              <div className="flex items-center justify-center gap-4 mt-3">
                <Link href="/" className="text-sm text-primary hover:underline">Back to Home</Link>
                <span className="text-muted-foreground">|</span>
                <Link href="/contact" className="text-sm text-primary hover:underline">Contact Us</Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
