import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import AppLayout from '../../../layouts/AppLayout';
import type { ContactGeneral } from '../../../types';
import CompanyForm from '../Company/Form';
import DetailForm from '../Detail/Form';
import PersonForm from '../Person/Form';
import GeneralForm from './Form';

interface Props {
    contactGeneral?: ContactGeneral;
    step: number;
}

function StepIndicator({ currentStep }: { currentStep: number }) {
    const steps = [
        { label: 'STEP 1', active: currentStep === 1 },
        { label: 'STEP 2', active: Math.trunc(currentStep) === 2 },
        { label: 'STEP 3', active: currentStep === 3 },
    ];

    return (
        <div className="mb-8 flex justify-center">
            <div className="flex flex-col gap-2 sm:flex-row">
                {steps.map((step) => (
                    <div
                        key={step.label}
                        className={[
                            'rounded-md border px-4 py-2 text-center text-sm font-semibold',
                            step.active
                                ? 'border-zinc-900 bg-zinc-900 text-white'
                                : 'border-zinc-200 bg-white text-zinc-500',
                        ].join(' ')}
                    >
                        {step.label}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Step({ contactGeneral, step: serverStep }: Props) {
    const [localStep, setLocalStep] = useState<number | null>(null);
  
    useEffect(() => {
        return router.on('success', () => setLocalStep(null));
    }, []);

    const step = localStep ?? serverStep;

    function backStep(value: number) {
        if (value === 2 && contactGeneral?.type === 'person') {
            setLocalStep(2.5);
            return;
        }

        if (value === 2 && contactGeneral?.type === 'company') {
            setLocalStep(2);
            return;
        }

        setLocalStep(value);
    }

    return (
        <AppLayout title="Contact">
            <Head title="Contact" />

            {step !== 4 && <StepIndicator currentStep={step} />}

            <div className="mx-auto max-w-2xl rounded-lg border border-zinc-200 bg-white p-6">
                {step === 1 && <GeneralForm contactGeneral={contactGeneral} />}

                {contactGeneral && step === 2 && (
                    <CompanyForm
                        contactGeneralId={contactGeneral.id}
                        contactCompany={contactGeneral.company}
                        onBackStep={backStep}
                    />
                )}

                {contactGeneral && step === 2.5 && (
                    <PersonForm
                        contactGeneralId={contactGeneral.id}
                        contactPerson={contactGeneral.person}
                        onBackStep={backStep}
                    />
                )}

                {contactGeneral && step === 3 && (
                    <DetailForm
                        contactGeneralId={contactGeneral.id}
                        contactDetail={contactGeneral.detail}
                        onBackStep={backStep}
                    />
                )}

                {step === 4 && (
                    <div className="py-8 text-center">
                        <p className="text-2xl font-semibold text-zinc-900">END</p>
                        <p className="mt-2 text-sm text-zinc-600">Thank you for your submission!</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
