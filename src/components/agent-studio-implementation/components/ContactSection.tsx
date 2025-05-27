import React, { useEffect, useRef } from 'react';

const ContactSection = () => {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//js-na2.hsforms.net/forms/embed/v2.js';
    script.type = 'text/javascript';
    script.charset = 'utf-8';
    script.onload = () => {
      // @ts-ignore
      if (window.hbspt) {
        // @ts-ignore
        window.hbspt.forms.create({
          portalId: '242872722',
          formId: '1c3aebf1-8776-41f7-864c-43d84b903e62',
          region: 'na2',
          target: '#hubspot-form'
        });
      }
    };
    document.body.appendChild(script);
  }, []);

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Ready to Get Started?</h2>
            <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-gray-800 max-w-3xl mx-auto">
              Let's discuss how our AI agent implementation services can accelerate your digital transformation journey
            </p>
          </div>

          <div className="glass-card p-6 md:p-8 rounded-xl border border-white/10">
            {/* HubSpot form will be rendered here */}
            <div id="hubspot-form" ref={formRef}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
