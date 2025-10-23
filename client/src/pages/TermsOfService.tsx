import { Link } from "wouter";
import { Shield } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-2xl shadow-xl p-8 lg:p-12 border">
          <div className="flex items-start gap-4 mb-8">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center flex-shrink-0">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Terms of Service
              </h1>
              <p className="text-sm text-muted-foreground italic mt-1">
                Effective Date: October 23, 2025 | Last Updated: October 23, 2025
              </p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8 p-4 bg-muted/30 rounded-lg">
              <p className="text-muted-foreground">Welcome to <strong>Erisu</strong> ("Company," "we," "our," or "us"). These Terms of Service ("Terms") govern your use of our website development services, website, and any related services provided by Erisu.</p>
              
              <p className="text-muted-foreground">By accessing our website, engaging our services, or entering into a service agreement with us, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access our services.</p>

              <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 my-4 rounded">
                <strong className="text-foreground">IMPORTANT:</strong> <span className="text-muted-foreground">Please read these Terms carefully. They contain important information about your legal rights, remedies, and obligations. By agreeing to these Terms, you agree to comply with and be bound by them.</span>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Services Provided</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">1.1 Scope of Services</h3>
              <p className="text-muted-foreground">Erisu provides professional website development services including but not limited to:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Custom website design and development</li>
                <li>Responsive web design</li>
                <li>E-commerce website development</li>
                <li>Content Management System (CMS) implementation</li>
                <li>Website maintenance and updates</li>
                <li>Web hosting setup assistance</li>
                <li>Domain registration assistance</li>
                <li>Search Engine Optimization (SEO) services</li>
                <li>Website security implementation</li>
                <li>Technical support and consultation</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">1.2 Service Agreements</h3>
              <p className="text-muted-foreground">Specific services, deliverables, timelines, and pricing will be outlined in individual project proposals or service agreements. In case of any conflict between these Terms and a specific service agreement, the service agreement shall prevail.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Client Responsibilities</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">2.1 Content and Materials</h3>
              <p className="text-muted-foreground">The Client agrees to:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Provide all necessary content, images, logos, and materials in a timely manner</li>
                <li>Ensure all provided materials are legally owned or properly licensed</li>
                <li>Review and provide feedback on designs and development work within agreed timeframes</li>
                <li>Provide accurate and complete information about project requirements</li>
                <li>Designate a primary point of contact for the project</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.2 Legal Compliance</h3>
              <p className="text-muted-foreground">The Client warrants that:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>All content provided does not infringe on any third-party intellectual property rights</li>
                <li>The website's purpose and content comply with all applicable laws and regulations</li>
                <li>They have the legal authority to enter into this agreement</li>
                <li>Any user data collected through the website will be handled in compliance with privacy laws</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Project Process</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">3.1 Project Phases</h3>
              <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                <li><strong className="text-foreground">Discovery & Planning:</strong> Initial consultation, requirements gathering, and project proposal</li>
                <li><strong className="text-foreground">Design:</strong> Creation of mockups, wireframes, and design concepts</li>
                <li><strong className="text-foreground">Development:</strong> Coding and building the website functionality</li>
                <li><strong className="text-foreground">Review & Testing:</strong> Client review, feedback implementation, and quality assurance</li>
                <li><strong className="text-foreground">Launch:</strong> Website deployment and go-live</li>
                <li><strong className="text-foreground">Post-Launch:</strong> Support period and maintenance (if applicable)</li>
              </ol>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.2 Revisions</h3>
              <p className="text-muted-foreground">Each project includes a specific number of revision rounds as outlined in the project proposal. Additional revisions beyond the agreed scope will be charged at our hourly rate.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.3 Timeline</h3>
              <p className="text-muted-foreground">Project timelines are estimates and dependent on timely client feedback and content provision. Delays in client response may result in extended project timelines.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Payment Terms</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">4.1 Pricing</h3>
              <p className="text-muted-foreground">All prices are in EUR and are exclusive of applicable taxes unless otherwise stated. Prices are subject to change with 30 days notice for ongoing services.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.2 Payment Schedule</h3>
              <p className="text-muted-foreground mb-4">Standard payment structure for projects:</p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse mb-4">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 bg-muted font-semibold text-foreground">Phase</th>
                      <th className="text-left p-3 bg-muted font-semibold text-foreground">Payment Percentage</th>
                      <th className="text-left p-3 bg-muted font-semibold text-foreground">Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3 text-muted-foreground">Initial Deposit</td>
                      <td className="p-3 text-muted-foreground">50%</td>
                      <td className="p-3 text-muted-foreground">Upon contract signing</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 text-muted-foreground">Final Payment</td>
                      <td className="p-3 text-muted-foreground">50%</td>
                      <td className="p-3 text-muted-foreground">Upon project completion</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground">Large projects may have custom payment schedules as outlined in the service agreement.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.3 Late Payments</h3>
              <p className="text-muted-foreground">Invoices are due within 30 days of issue. Late payments may incur:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Interest charges of 1.5% per month on outstanding balances</li>
                <li>Suspension of work until payment is received</li>
                <li>Removal of website from hosting if applicable</li>
                <li>Collection fees and legal costs if collection action is necessary</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.4 Refunds</h3>
              <p className="text-muted-foreground">Due to the custom nature of our services, refunds are evaluated on a case-by-case basis. Work completed and time invested is non-refundable.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Intellectual Property Rights</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">5.1 Client Content</h3>
              <p className="text-muted-foreground">The Client retains all rights to content, images, and materials provided to us. By providing such materials, the Client grants us a license to use them solely for the purpose of completing the project.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">5.2 Website Ownership</h3>
              <p className="text-muted-foreground">Upon full payment:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>The Client owns the final website design and content</li>
                <li>The Client receives rights to use the custom code developed specifically for their project</li>
                <li>We retain rights to any proprietary frameworks, libraries, or general methodologies</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">5.3 Portfolio Rights</h3>
              <p className="text-muted-foreground">We reserve the right to display the completed website in our portfolio and marketing materials unless otherwise agreed in writing.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">5.4 Third-Party Components</h3>
              <p className="text-muted-foreground">Websites may include third-party components (plugins, libraries, stock images) which are subject to their own licensing terms. We will inform the Client of any such components and their licensing requirements.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Confidentiality</h2>
              
              <p className="text-muted-foreground">Both parties agree to:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Keep confidential all proprietary information received from the other party</li>
                <li>Not disclose confidential information to third parties without written consent</li>
                <li>Use confidential information solely for the purpose of fulfilling obligations under this agreement</li>
                <li>Return or destroy confidential information upon request</li>
              </ul>
              
              <p className="text-muted-foreground mt-4">This obligation survives termination of these Terms for a period of 3 years.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Warranties and Disclaimers</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">7.1 Our Warranties</h3>
              <p className="text-muted-foreground">We warrant that:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Services will be performed in a professional and workmanlike manner</li>
                <li>The website will function substantially as described for 30 days post-launch</li>
                <li>We have the right to provide the services offered</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">7.2 Disclaimers</h3>
              <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 my-4 rounded">
                <p className="text-muted-foreground font-semibold mb-2">EXCEPT AS EXPRESSLY PROVIDED, SERVICES ARE PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND. WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:</p>
                <ul className="text-muted-foreground space-y-1">
                  <li>MERCHANTABILITY</li>
                  <li>FITNESS FOR A PARTICULAR PURPOSE</li>
                  <li>NON-INFRINGEMENT</li>
                  <li>WEBSITE PERFORMANCE OR UPTIME</li>
                  <li>THIRD-PARTY SERVICE AVAILABILITY</li>
                  <li>SEARCH ENGINE RANKINGS</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">7.3 Bug Fixes</h3>
              <p className="text-muted-foreground">We provide 30 days of free bug fixes post-launch for issues directly related to our code. This does not include:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Issues caused by client modifications</li>
                <li>Third-party plugin or service failures</li>
                <li>Hosting or server-related issues</li>
                <li>Feature additions or enhancements</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">8. Limitation of Liability</h2>
              
              <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 my-4 rounded">
                <p className="text-muted-foreground font-semibold mb-2">LIMITATION: IN NO EVENT SHALL ERISU BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:</p>
                <ul className="text-muted-foreground space-y-1">
                  <li>Loss of profits, data, or business opportunities</li>
                  <li>Service interruptions or website downtime</li>
                  <li>Third-party service failures</li>
                  <li>Security breaches not directly caused by our negligence</li>
                </ul>
                <p className="text-muted-foreground font-semibold mt-4">OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY THE CLIENT FOR THE SPECIFIC SERVICE GIVING RISE TO THE CLAIM.</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">9. Indemnification</h2>
              
              <p className="text-muted-foreground">The Client agrees to indemnify, defend, and hold harmless Erisu, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorney's fees, arising out of or in any way connected with:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Client's use of the website we develop</li>
                <li>Violation of these Terms</li>
                <li>Infringement of third-party intellectual property rights</li>
                <li>Content provided by the Client</li>
                <li>Violation of applicable laws or regulations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">10. Termination</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">10.1 Termination by Client</h3>
              <p className="text-muted-foreground">The Client may terminate the project with written notice. In case of termination:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Client is responsible for payment of all work completed to date</li>
                <li>Initial deposits are non-refundable</li>
                <li>We will provide all completed work files upon payment</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">10.2 Termination by Erisu</h3>
              <p className="text-muted-foreground">We may terminate services if:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>Client fails to make timely payments</li>
                <li>Client breaches these Terms</li>
                <li>Client fails to provide necessary materials or feedback for 30+ days</li>
                <li>Client requests work that is illegal or unethical</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">10.3 Effects of Termination</h3>
              <p className="text-muted-foreground">Upon termination:</p>
              <ul className="text-muted-foreground space-y-1">
                <li>All outstanding invoices become immediately due</li>
                <li>Each party returns or destroys confidential information</li>
                <li>Client receives completed work upon full payment</li>
                <li>Ongoing services (hosting, maintenance) cease</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">11. Dispute Resolution</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">11.1 Good Faith Negotiation</h3>
              <p className="text-muted-foreground">Parties agree to attempt to resolve disputes through good faith negotiation before pursuing formal proceedings.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">11.2 Mediation</h3>
              <p className="text-muted-foreground">If negotiation fails, parties agree to attempt mediation with a mutually agreed mediator before litigation.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">11.3 Governing Law</h3>
              <p className="text-muted-foreground">These Terms shall be governed by and construed in accordance with the laws of Estonia, without regard to its conflict of law provisions.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">11.4 Venue</h3>
              <p className="text-muted-foreground">Any legal action related to these Terms must be filed in the courts of Estonia.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">12. General Provisions</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">12.1 Entire Agreement</h3>
              <p className="text-muted-foreground">These Terms, together with any project proposals or service agreements, constitute the entire agreement between the parties.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">12.2 Amendments</h3>
              <p className="text-muted-foreground">We reserve the right to modify these Terms at any time. Changes become effective 30 days after posting. Continued use of services after changes constitutes acceptance.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">12.3 Severability</h3>
              <p className="text-muted-foreground">If any provision of these Terms is found to be unenforceable, the remaining provisions shall continue in full force and effect.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">12.4 Waiver</h3>
              <p className="text-muted-foreground">Failure to enforce any right or provision of these Terms shall not be deemed a waiver of such right or provision.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">12.5 Assignment</h3>
              <p className="text-muted-foreground">The Client may not assign or transfer these Terms without our written consent. We may assign our rights and obligations without restriction.</p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">12.6 Independent Contractors</h3>
              <p className="text-muted-foreground">The parties are independent contractors. Nothing in these Terms creates a partnership, joint venture, agency, or employment relationship.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">13. Contact Information</h2>
              
              <div className="bg-primary/5 border-l-4 border-primary p-6 my-4 rounded">
                <h3 className="text-lg font-semibold text-foreground mb-3">Questions About These Terms?</h3>
                <p className="text-muted-foreground mb-4">If you have any questions about these Terms of Service, please contact us:</p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Erisu</strong><br />
                  Email: <a href="mailto:info@erisu.eu" className="text-primary hover:underline">info@erisu.eu</a><br />
                  Location: Based in Estonia, Available Globally
                </p>
                <p className="text-muted-foreground mt-3">
                  <strong className="text-foreground">Business Hours:</strong><br />
                  Monday - Friday: 9:00 AM - 6:00 PM EET
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">14. Acceptance of Terms</h2>
              
              <p className="text-muted-foreground">By using our services or website, you acknowledge that you have read these Terms of Service, understand them, and agree to be bound by them. If you do not agree to these Terms, you must not use our services.</p>
              
              <p className="text-muted-foreground mt-4">These Terms of Service were last updated on <strong className="text-foreground">October 23, 2025</strong>. We encourage you to review these Terms periodically for any changes.</p>
            </section>

            <div className="text-center pt-8 mt-8 border-t">
              <p className="text-sm text-muted-foreground">
                © 2025 Erisu. All rights reserved.
              </p>
              <div className="flex items-center justify-center gap-4 mt-3">
                <Link href="/" className="text-sm text-primary hover:underline">Back to Home</Link>
                <span className="text-muted-foreground">|</span>
                <Link href="/contact" className="text-sm text-primary hover:underline">Contact Us</Link>
                <span className="text-muted-foreground">|</span>
                <Link href="/privacy" className="text-sm text-primary hover:underline">Privacy Policy</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
