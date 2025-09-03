'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import DOMPurify from 'dompurify';
import validator from 'validator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { CheckCircle, Download, Loader2, X } from 'lucide-react';

// Comprehensive disposable email domains list (updated for 2025)
const DISPOSABLE_EMAIL_DOMAINS = [
  '10minutemail.com',
  'tempmail.org',
  'guerrillamail.com',
  'mailinator.com',
  'yopmail.com',
  'throwaway.email',
  'temp-mail.org',
  'dispostable.com',
  'fakeinbox.com',
  'maildrop.cc',
  'sharklasers.com',
  'guerrillamail.de',
  'guerrillamail.net',
  'guerrillamail.biz',
  'guerrillamail.org',
  'spam4.me',
  'grr.la',
  'guerrillamailblock.com',
  '20minutemail.com',
  'emailondeck.com',
  'tempail.com',
  'getnada.com',
  'mohmal.com',
  'mytrashmail.com',
  'trashmail.com',
  'tempinbox.com',
  'emailfake.com',
  'minuteinbox.com',
  'tempmailaddress.com',
  'burnermail.io',
  'tempmail.ninja',
  'guerrillamail.info',
  'guerrillamail.com',
  'duck.com',
  'mailnesia.com',
  'mailcatch.com',
  'inboxkitten.com',
  'temp-mail.io',
  'tempmail.email',
  'emaildrop.io',
  'mailsac.com',
];

// Security utility functions
const sanitizeInput = (input: string): string => {
  if (typeof window === 'undefined') return input; // Server-side safety
  return DOMPurify.sanitize(input.trim(), {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
    FORBID_TAGS: ['script', 'object', 'embed', 'base', 'link'],
  });
};

const isDisposableEmail = (email: string): boolean => {
  const domain = email.split('@')[1]?.toLowerCase();
  return DISPOSABLE_EMAIL_DOMAINS.includes(domain);
};

const detectSuspiciousPatterns = (text: string): boolean => {
  const suspiciousPatterns = [
    /<script/i,
    /javascript:/i,
    /vbscript:/i,
    /data:/i,
    /on\w+=/i,
    /eval\(/i,
    /expression\(/i,
    /url\(/i,
    /import\(/i,
    /document\./i,
    /window\./i,
    /alert\(/i,
    /confirm\(/i,
    /prompt\(/i,
    /%3C/i,
    /%3E/i,
    /&lt;/i,
    /&gt;/i, // Encoded brackets
    /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/, // Control characters
    /(?:union|select|insert|update|delete|drop|create|alter|exec|execute)/i, // SQL keywords
  ];
  return suspiciousPatterns.some(pattern => pattern.test(text));
};

// const validatePhoneNumber = (phone: string): boolean => {
//   if (!phone || phone.trim() === '') return true;
//   const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
//   // More strict phone validation
//   return /^[1-9]\d{6,14}$/.test(cleanPhone) && validator.isMobilePhone(phone, 'any', { strictMode: false });
// };

// Enhanced form validation schema with security measures
const formSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: 'Full name must be at least 2 characters.' })
    .max(100, { message: 'Full name must be less than 100 characters.' })
    .regex(/^[a-zA-Z\s\-'\.]+$/, {
      message:
        'Full name can only contain letters, spaces, hyphens, apostrophes, and periods.',
    })
    .refine(name => !detectSuspiciousPatterns(name), {
      message: 'Invalid characters detected in name.',
    })
    .transform(name => sanitizeInput(name)),

  email: z
    .string()
    .min(1, { message: 'Email address is required.' })
    .max(254, { message: 'Email address is too long.' }) // RFC 5321 limit
    .email({ message: 'Please enter a valid email address.' })
    .refine(
      email =>
        validator.isEmail(email, {
          allow_utf8_local_part: false,
          require_tld: true,
          allow_ip_domain: false,
          domain_specific_validation: true,
        }),
      { message: 'Please enter a valid email address.' }
    )
    .refine(email => !isDisposableEmail(email), {
      message: 'Please use a valid business or personal email address.',
    })
    .refine(
      email => {
        // Additional suspicious email pattern detection
        const suspiciousEmailPatterns = [
          /test@test/i,
          /example@example/i,
          /admin@admin/i,
          /user@user/i,
          /noreply@/i,
          /no-reply@/i,
          /donotreply@/i,
          /@localhost/i,
          /^\d+@/i, // starts with numbers only
          /^[a-z]{1,2}@/i, // very short local part
          /(.)\1{4,}/, // repeated characters (5 or more)
          /@[^.]+$/i, // no dot in domain
          /\+.*\+/i, // multiple plus signs
          /@.*@/i, // multiple @ symbols
        ];
        return !suspiciousEmailPatterns.some(pattern => pattern.test(email));
      },
      { message: 'Please enter a valid email address.' }
    )
    .transform(email => sanitizeInput(email.toLowerCase())),

  phoneNumber: z
    .string()
    .default('')
    .refine(
      phone => {
        if (!phone || phone.trim() === '') return true;
        // More lenient phone validation to match API
        const cleanPhone = phone.replace(/[^\d+\-\s\(\)]/g, '');
        return cleanPhone.length >= 7 && cleanPhone.length <= 20;
      },
      {
        message: 'Please enter a valid phone number.',
      }
    )
    .transform(phone => (phone ? sanitizeInput(phone) : '')),

  useCase: z
    .string()
    .default('')
    .refine(
      useCase => {
        if (!useCase || useCase.trim() === '') return true;
        return useCase.length <= 1000 && !detectSuspiciousPatterns(useCase);
      },
      { message: 'Use case contains invalid content or is too long.' }
    )
    .transform(useCase => (useCase ? sanitizeInput(useCase) : '')),
});

type EbookFormData = z.infer<typeof formSchema>;

interface EbookDownloadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EbookDownloadForm({ isOpen, onClose }: EbookDownloadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [submissionData, setSubmissionData] = useState<{
    submissionId: string;
    isExisting: boolean;
  } | null>(null);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      useCase: '',
    },
  });

  // Rate limiting and security checks
  const performSecurityChecks = (
    values: EbookFormData,
    formElement: HTMLFormElement
  ): boolean => {
    // Check for rapid successive submissions
    if (attemptCount >= 3) {
      setSubmitError('Too many attempts. Please wait before trying again.');
      return false;
    }

    // Honeypot field check
    const honeypotField = formElement.querySelector(
      'input[name="website"]'
    ) as HTMLInputElement;

    if (honeypotField && honeypotField.value.trim() !== '') {
      // Silent fail for bots
      setSubmitError('Please try again.');
      return false;
    }

    // Check for suspicious patterns in combined data
    const combinedText = `${values.fullName} ${values.email} ${values.useCase || ''}`;

    if (detectSuspiciousPatterns(combinedText)) {
      setSubmitError('Invalid data detected. Please check your inputs.');
      return false;
    }

    // Check for bot-like behavior (too fast submission)
    const currentTime = Date.now();
    const openTime =
      (window as Window & { formOpenTime?: number }).formOpenTime ||
      currentTime;
    const formOpenTime = currentTime - openTime;

    if (formOpenTime < 2000) {
      // Less than 2 seconds
      setSubmitError('Please take your time to fill out the form properly.');
      return false;
    }

    // Check for suspicious email and name combinations
    const hasTestEmail = values.email.toLowerCase().includes('test');
    const hasTestName = values.fullName.toLowerCase().includes('test');

    if (hasTestEmail && hasTestName) {
      setSubmitError('Please provide valid contact information.');
      return false;
    }

    return true;
  };

  const onSubmit = async (values: EbookFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setAttemptCount(prev => prev + 1);

    try {
      // Get form element for security checks
      const formElement = document.querySelector('form') as HTMLFormElement;

      // Perform security checks
      if (!performSecurityChecks(values, formElement)) {
        setIsSubmitting(false);
        return;
      }

      // Submit to API endpoint
      const requestBody = {
        fullName: values.fullName,
        email: values.email,
        phoneNumber: values.phoneNumber || '',
        useCase: values.useCase || '',
        // Honeypot field (should always be empty for legitimate users)
        website: '',
      };

      const response = await fetch('/api/ebook-submission', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit form');
      }

      // Set the download URL and submission data from API response
      setDownloadUrl(result.downloadUrl);
      setSubmissionData({
        submissionId: result.submissionId,
        isExisting: result.isExisting,
      });

      setIsSubmitted(true);
      setIsSubmitting(false);
      setAttemptCount(0); // Reset on success

      // Log successful submission for analytics (optional)
      // console.log('Form submitted successfully:', result.submissionId);

      // Auto-close and reset after successful download
      setTimeout(() => {
        handleClose();
      }, 8000); // Increased time to allow user to download
    } catch (error) {
      // Only log errors in development
      if (process.env.NODE_ENV === 'development') {
        console.error('Form submission error:', error);
      }
      setIsSubmitting(false);

      // Set user-friendly error message
      if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        setSubmitError(
          'Something went wrong. Please try again or contact our support team.'
        );
      }
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setIsSubmitting(false);
    setSubmitError(null);
    setAttemptCount(0);
    setDownloadUrl(null);
    setSubmissionData(null);
    form.reset();
    onClose();
  };

  // Track form open time for bot detection
  React.useEffect(() => {
    if (isOpen) {
      (window as Window & { formOpenTime?: number }).formOpenTime = Date.now();
    }
  }, [isOpen]);

  const handleDownload = () => {
    // Open the PDF in a new tab
    if (downloadUrl) {
      window.open(downloadUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md max-w-[95vw] mx-auto bg-white/95 backdrop-blur-md border border-purple-200/50 shadow-2xl">
        {!isSubmitted ? (
          <>
            <DialogHeader className="text-center space-y-3">
              <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
                <Download className="w-6 h-6 text-[#06C285]" />
                Download cIV E-book
              </DialogTitle>
              <DialogDescription className="text-gray-600 leading-relaxed">
                Get instant access to our comprehensive guide on AI-powered GxP
                validation. Fill out the form below to download your free copy.
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4 mt-6"
              >
                {/* Honeypot field - hidden from users but visible to bots */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{
                    position: 'absolute',
                    left: '-9999px',
                    opacity: 0,
                    pointerEvents: 'none',
                  }}
                  aria-hidden="true"
                />
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">
                        Full Name <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your full name"
                          className="border-gray-300 focus:border-[#06C285] focus:ring-[#06C285] bg-white/80 backdrop-blur-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">
                        Email Address <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email address"
                          className="border-gray-300 focus:border-[#06C285] focus:ring-[#06C285] bg-white/80 backdrop-blur-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">
                        Phone Number{' '}
                        <span className="text-gray-400 text-sm">
                          (Optional)
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="Enter your phone number"
                          className="border-gray-300 focus:border-[#06C285] focus:ring-[#06C285] bg-white/80 backdrop-blur-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="useCase"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">
                        What&apos;s your use case?{' '}
                        <span className="text-gray-400 text-sm">
                          (Optional)
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your validation needs or use case..."
                          className="border-gray-300 focus:border-[#06C285] focus:ring-[#06C285] bg-white/80 backdrop-blur-sm min-h-[80px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                  )}
                />

                {submitError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                    <p className="text-red-700 text-sm font-medium">
                      {submitError}
                    </p>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClose}
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-[#06C285] hover:bg-[#05A670] text-white shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Get E-book
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </>
        ) : (
          <div className="text-center py-8 space-y-6">
            {/* Loading animation while waiting for download URL */}
            {!downloadUrl ? (
              <div className="space-y-6">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    Processing Your Request...
                  </h3>
                  <p className="text-gray-600">
                    We&apos;re preparing your e-book download. This will just
                    take a moment.
                  </p>
                </div>

                {/* Animated progress dots */}
                <div className="flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                </div>
              </div>
            ) : (
              /* Success state with download button */
              <div className="space-y-6">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    Thank You!
                  </h3>
                  <p className="text-gray-600">
                    Your form has been submitted successfully. You can now
                    download the e-book.
                  </p>
                  {submissionData?.isExisting && (
                    <p className="text-sm text-blue-600">
                      We@apos;ve updated your information in our records.
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={handleDownload}
                    className="w-full bg-[#06C285] hover:bg-[#05A670] text-white shadow-md hover:shadow-lg transition-all duration-200 animate-pulse"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download E-book Now
                  </Button>

                  <Button
                    variant="outline"
                    onClick={handleClose}
                    className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Close
                  </Button>
                </div>

                <p className="text-xs text-gray-500">
                  This dialog will automatically close in a few seconds.
                </p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
