import { ChevronRight, Shield, FileText, Scale, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Section = ({ title, children, icon: Icon }: { title: string, children: React.ReactNode, icon: any }) => (
    <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center space-x-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Icon className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            {children}
        </div>
    </div>
);

const TermsAndConditions = () => {
    return (
        <div className="min-h-screen bg-slate-50 py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-green-100 border border-green-200">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Legal Center</span>
                    </div>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tight">Terms & Conditions</h1>
                    <p className="text-gray-500 max-w-xl mx-auto italic">
                        Last updated: April 12, 2026. Please read these terms carefully before using our platform.
                    </p>
                </div>

                {/* Content */}
                <div className="space-y-8">
                    <Section title="Acceptance of Terms" icon={FileText}>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            By accessing and using the DE Market platform, you agree to be bound by these Terms and Conditions. Our platform serves as a direct bridge between local independent farmers and consumers.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            These terms govern your use of the website, mobile applications, and any related services. If you do not agree with any part of these terms, you must not use our platform.
                        </p>
                    </Section>

                    <Section title="Platform Marketplace" icon={Scale}>
                        <h3 className="font-bold text-gray-800 mb-3">Farmers' Responsibility</h3>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Farmers are responsible for the quality, safety, and legality of the products they list. DE Market does not own the inventory and acts only as a facilitator for transactions.
                        </p>
                        
                        <h3 className="font-bold text-gray-800 mb-3">Consumer Obligations</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Consumers agree to provide accurate information for delivery and payment. Orders placed through the platform constitute a binding agreement to purchase from the respective farmer.
                        </p>
                    </Section>

                    <Section title="Privacy & Data" icon={Shield}>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Your privacy is paramount. We handle your data according to our Privacy Policy. By using DE Market, you consent to the collection and use of information as outlined in that policy.
                        </p>
                        <ul className="space-y-3">
                            {['Data encryption at rest and in transit', 'No third-party data sharing without consent', 'SSL secured transactions'].map((item) => (
                                <li key={item} className="flex items-center text-sm text-gray-500">
                                    <ChevronRight className="h-4 w-4 text-green-500 mr-2" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Section>

                    <Section title="Dispute Resolution" icon={HelpCircle}>
                        <p className="text-gray-600 leading-relaxed">
                            In the event of a dispute regarding product quality or delivery, users are encouraged to resolve the matter directly through the platform's communication tools. DE Market reserves the right to intervene as a neutral mediator should direct resolution fail.
                        </p>
                    </Section>
                </div>

                {/* Footer Note */}
                <div className="mt-20 text-center bg-green-900 rounded-[2rem] p-12 text-white">
                    <h3 className="text-2xl font-bold mb-4">Have Questions?</h3>
                    <p className="text-green-100 mb-8 max-w-md mx-auto">
                        If you need clarification on any of these terms, our legal team is here to help you navigate our platform safely.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Button className="bg-white text-green-900 hover:bg-green-50 font-bold px-8 py-6 rounded-2xl">
                            Contact Support
                        </Button>
                        <Button variant="outline" className="border-white/30 hover:bg-white/10 text-white font-bold px-8 py-6 rounded-2xl">
                            View Privacy Policy
                        </Button>
                    </div>
                </div>

                <div className="mt-12 text-center text-gray-400 text-sm">
                    &copy; 2026 De Project Market. All rights reserved. Registered under Agricultural Commerce Act.
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
