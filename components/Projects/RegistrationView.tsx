'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaClinicMedical,
  FaDownload,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaGlobe,
  FaIdCard,
  FaLock,
  FaMap,
  FaMapMarkerAlt,
  FaPhone,
  FaRocket,
  FaUserMd,
  FaWhatsapp,
} from 'react-icons/fa';
import { ProjectDetails } from '@/lib/github';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { LanguageSwitcher, useEcosystemLocale } from './EcosystemLocaleProvider';

const WHATSAPP_NUMBER = '213657293332';

export default function RegistrationView({ data }: { data: ProjectDetails }) {
  const { config, hero, manifest } = data;
  const { lang, isRtl, t } = useEcosystemLocale();
  const slugLower = config.slug.toLowerCase();
  const isDental = slugLower === 'dentaltid';
  const isLicenseInquiry = slugLower === 'zta_mechanical' || slugLower === 'smartrad';

  // DentalTid Cloud Registration State
  const [clinicName, setClinicName] = useState('');
  const [dentistName, setDentistName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [province, setProvince] = useState('');
  const [country, setCountry] = useState('Algeria');
  const [address, setAddress] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  // License Inquiry State (for ZTA Mechanical / SMARTRAD)
  const [fullName, setFullName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [inquiryNotes, setInquiryNotes] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const ui = {
    en: {
      back: `Back to ${config.name}`,
      dentalTitle: 'Clinic Onboarding',
      dentalSub: 'Create your DentalTid cloud clinic profile and start your 30-day evaluation.',
      successTitle: 'Registration Complete',
      successSub: 'Your profile is now active. Sign in from the desktop app using your email and password.',
      downloadApp: 'Download Installer',
      returnPortal: 'Return to Official Page',
      terms: 'I accept the license agreement and privacy policy.',
      termsErr: 'Please accept the terms and privacy policy.',
      submitDental: isLoading ? 'Creating Clinic Profile...' : 'Register Clinic',
      licenseTitle: `${config.name} — License & Access Request`,
      licenseSub: 'Request a trial extension, academic license, or commercial activation key.',
      sendWhatsapp: 'Send Request via WhatsApp',
      directTitle: `Get Started with ${config.name}`,
      directSub: `${config.name} accounts are created directly inside the application.`,
      launchPrimary: manifest ? t(manifest.hero.primaryCta.label) : hero.ctaPrimaryLabel,
    },
    fr: {
      back: `Retour à ${config.name}`,
      dentalTitle: 'Inscription Clinique',
      dentalSub: 'Créez votre profil clinique DentalTid et démarrez votre essai de 30 jours.',
      successTitle: 'Inscription Réussie',
      successSub: 'Votre profil est actif. Connectez-vous dans l’application Windows avec votre e-mail et mot de passe.',
      downloadApp: 'Télécharger l’installateur',
      returnPortal: 'Retour à la Page Officielle',
      terms: 'J’accepte le contrat de licence et la politique de confidentialité.',
      termsErr: 'Veuillez accepter les conditions et la politique de confidentialité.',
      submitDental: isLoading ? 'Création du profil...' : 'Inscrire la Clinique',
      licenseTitle: `${config.name} — Demande de Licence & Accès`,
      licenseSub: 'Demandez une clé d’activation académique, professionnelle ou un accès anticipé.',
      sendWhatsapp: 'Envoyer via WhatsApp',
      directTitle: `Démarrer avec ${config.name}`,
      directSub: `Les comptes ${config.name} se créent directement dans l’application.`,
      launchPrimary: manifest ? t(manifest.hero.primaryCta.label) : hero.ctaPrimaryLabel,
    },
    ar: {
      back: `العودة إلى ${config.name}`,
      dentalTitle: 'تسجيل العيادة السحابي',
      dentalSub: 'أنشئ ملف عيادتك على DentalTid وابدأ الفترة التجريبية لمدة 30 يوماً.',
      successTitle: 'تم التسجيل بنجاح',
      successSub: 'ملفك نشط الآن. قم بتسجيل الدخول في تطبيق ويندوز عبر البريد الإلكتروني وكلمة المرور.',
      downloadApp: 'تحميل برنامج التثبيت',
      returnPortal: 'العودة إلى الصفحة الرسمية',
      terms: 'أوافق على اتفاقية الترخيص وسياسة الخصوصية.',
      termsErr: 'يرجى الموافقة على الشروط وسياسة الخصوصية.',
      submitDental: isLoading ? 'جاري إنشاء الملف...' : 'تسجيل العيادة الآن',
      licenseTitle: `${config.name} — طلب ترخيص أو وصول`,
      licenseSub: 'اطلب مفتاح تفعيل احترافي أو ترخيصاً بحثياً أو وصولاً مباشراً.',
      sendWhatsapp: 'إرسال الطلب عبر واتساب',
      directTitle: `ابدأ مع ${config.name}`,
      directSub: `يتم إنشاء الحسابات مباشرة داخل تطبيق ${config.name}.`,
      launchPrimary: manifest ? t(manifest.hero.primaryCta.label) : hero.ctaPrimaryLabel,
    },
  }[lang];

  const handleDentalRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      setError(ui.termsErr);
      return;
    }
    setIsLoading(true);
    setError('');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const now = new Date().toISOString();
      const licenseKey = uuidv4();
      const licenseExpiry = new Date();
      licenseExpiry.setFullYear(licenseExpiry.getFullYear() + 100);

      await setDoc(doc(db, 'users', user.uid, 'profile', 'info'), {
        uid: user.uid,
        email,
        licenseKey,
        plan: 'SubscriptionPlan.trial',
        status: 'SubscriptionStatus.active',
        licenseExpiry: licenseExpiry.toISOString(),
        createdAt: now,
        lastLogin: now,
        lastSync: now,
        clinicName,
        dentistName,
        fullName: dentistName,
        phoneNumber: phone,
        medicalLicenseNumber: licenseNumber,
        trialStartDate: now,
        isPremium: 0,
        premiumExpiryDate: null,
        cumulativePatients: 0,
        cumulativeAppointments: 0,
        cumulativeInventory: 0,
        isManagedUser: 0,
        managedByDentistId: null,
        role: 'UserRole.dentist',
        username: null,
        pin: null,
        province,
        country,
        clinicAddress: address,
        lastPrescriptionNumber: 0,
      });

      setIsRegistered(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLicenseInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `[${config.name} License / Access Request]\nName: ${fullName}\nOrganization: ${orgName}\nEmail: ${email}\nNotes: ${inquiryNotes}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const primaryHref = manifest?.hero.primaryCta.link || hero.ctaPrimaryLink || `/projects/${config.slug}`;

  return (
    <div
      className={`min-h-screen bg-[#080A0E] text-white selection:bg-emerald-500/30 flex flex-col ${isRtl ? 'font-arabic' : ''}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-[#080A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 md:px-8">
          <Link
            href={`/projects/${config.slug}`}
            className="inline-flex items-center gap-3 text-sm md:text-base font-bold text-neutral-300 hover:text-emerald-400 transition-colors"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <FaArrowLeft className={isRtl ? 'rotate-180' : ''} />
            </span>
            <span>{ui.back}</span>
          </Link>
          <LanguageSwitcher compact />
        </div>
      </header>

      <main className="flex-grow mx-auto w-full max-w-4xl px-4 md:px-8 pt-28 pb-20">
        {isDental ? (
          isRegistered ? (
            <div className="rounded-3xl border border-emerald-500/30 bg-[#0D1117] p-10 md:p-14 text-center space-y-6">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-black">
                <FaCheckCircle size={36} />
              </div>
              <h1 className="text-3xl md:text-5xl font-black">{ui.successTitle}</h1>
              <p className="text-neutral-300 text-base md:text-lg max-w-xl mx-auto">{ui.successSub}</p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-emerald-500 px-8 py-4 font-black text-black hover:bg-emerald-400 transition-colors"
                >
                  <FaDownload />
                  <span>{ui.downloadApp}</span>
                </a>
                <Link
                  href={`/projects/${config.slug}`}
                  className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-bold text-white hover:bg-white/10 transition-colors"
                >
                  {ui.returnPortal}
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="text-center space-y-3">
                <h1 className="text-3xl md:text-5xl font-black">{ui.dentalTitle}</h1>
                <p className="text-neutral-400 text-base md:text-lg">{ui.dentalSub}</p>
              </div>

              <form
                onSubmit={handleDentalRegister}
                className="rounded-3xl border border-white/10 bg-[#0D1117] p-6 md:p-10 space-y-6"
              >
                {error && (
                  <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-semibold text-red-400">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-11 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                  <div className="relative">
                    <FaClinicMedical className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="text"
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                      placeholder="Clinic Name"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="relative">
                    <FaUserMd className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="text"
                      value={dentistName}
                      onChange={(e) => setDentistName(e.target.value)}
                      placeholder="Dentist Full Name"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="relative">
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="relative">
                    <FaIdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="text"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      placeholder="Medical License #"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="relative">
                    <FaMap className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="text"
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      placeholder="Province / Wilaya"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="relative">
                    <FaGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      required
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Country"
                      className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Clinic Address"
                    className="w-full rounded-xl border border-white/10 bg-white/5 pl-11 pr-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <label className="flex items-center gap-3 text-sm text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="h-4 w-4 accent-emerald-500"
                  />
                  <span>{ui.terms}</span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-2xl bg-emerald-500 py-4 text-base font-black text-black hover:bg-emerald-400 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {ui.submitDental}
                </button>
              </form>
            </div>
          )
        ) : isLicenseInquiry ? (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-3xl md:text-5xl font-black">{ui.licenseTitle}</h1>
              <p className="text-neutral-400 text-base md:text-lg">{ui.licenseSub}</p>
            </div>

            <form
              onSubmit={handleLicenseInquiry}
              className="rounded-3xl border border-white/10 bg-[#0D1117] p-6 md:p-10 space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="Organization / University / Desk"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-emerald-500"
                />
              </div>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-emerald-500"
              />
              <textarea
                rows={4}
                value={inquiryNotes}
                onChange={(e) => setInquiryNotes(e.target.value)}
                placeholder="Tell us your use case or license tier..."
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 rounded-2xl bg-emerald-500 py-4 text-base font-black text-black hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                <FaWhatsapp size={20} />
                <span>{ui.sendWhatsapp}</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#0D1117] p-10 md:p-14 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <FaRocket size={28} />
            </div>
            <h1 className="text-3xl md:text-5xl font-black">{ui.directTitle}</h1>
            <p className="text-neutral-300 text-base md:text-lg max-w-xl mx-auto">{ui.directSub}</p>
            <div className="pt-2">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl bg-emerald-500 px-8 py-4 font-black text-black hover:bg-emerald-400 transition-colors"
              >
                <FaRocket />
                <span>{ui.launchPrimary}</span>
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
