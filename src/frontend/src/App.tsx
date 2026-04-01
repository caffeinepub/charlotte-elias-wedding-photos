import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";
import { useAddSubmission, useGetSubmissions } from "./hooks/useQueries";
import { detectLocale, getTranslations } from "./i18n";

const locale = detectLocale();
const t = getTranslations(locale);

const CORRECT_PASSWORD = "datler";

function checkPassword(input: string): boolean {
  return input.trim().toLowerCase() === CORRECT_PASSWORD;
}

const steps = [
  {
    id: "step1",
    img: "/assets/select-019d498e-6bc7-77de-895c-618976abe610.jpg",
    num: 1,
  },
  {
    id: "step2",
    img: "/assets/share-019d498e-6bdf-740d-85d9-6f4ecdffbfe4.jpg",
    num: 2,
  },
  {
    id: "step3",
    img: "/assets/copylink-019d498e-6c12-703a-b5ae-622e78bbaeb0.jpg",
    num: 3,
  },
];

const stepLabels = [
  { title: () => t.step1Title, desc: () => t.step1Desc },
  { title: () => t.step2Title, desc: () => t.step2Desc },
  { title: () => t.step3Title, desc: () => t.step3Desc },
];

export default function App() {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    link?: string;
    password?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const [unlockPassword, setUnlockPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockError, setUnlockError] = useState("");

  const { isFetching: actorLoading } = useActor();
  const { data: submissions = [] } = useGetSubmissions(isUnlocked);
  const addMutation = useAddSubmission();

  const isSubmitDisabled = actorLoading || addMutation.isPending;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors: { name?: string; link?: string; password?: string } = {};
    if (!name.trim()) errors.name = t.errorNameRequired;
    if (!link.startsWith("https://share.icloud.com/"))
      errors.link = t.errorLinkInvalid;
    if (!checkPassword(formPassword)) errors.password = t.errorPasswordWrong;
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    addMutation.mutate(
      { name: name.trim(), link: link.trim() },
      {
        onSuccess: () => {
          setSubmitted(true);
          setName("");
          setLink("");
          setFormPassword("");
          setFormErrors({});
          toast.success(t.successMessage);
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  }

  function handleUnlock() {
    if (checkPassword(unlockPassword)) {
      setIsUnlocked(true);
      setUnlockError("");
    } else {
      setUnlockError(t.wrongPassword);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="text-center py-16 px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-script text-5xl md:text-7xl leading-tight"
          style={{ color: "oklch(0.75 0.072 68)" }}
        >
          Charlotte &amp; Elias 4.4.2026 {"\u{1F492}"}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-4 text-muted-foreground font-display italic text-lg md:text-xl max-w-xl mx-auto"
        >
          {t.tagline}
        </motion.p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-24 bg-border" />
          <span className="text-primary text-lg">&#10022;</span>
          <div className="h-px w-24 bg-border" />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-20 space-y-20">
        {/* Instructions Section */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-2xl md:text-3xl text-center mb-10 text-foreground"
          >
            {t.howToTitle}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                data-ocid={`instructions.item.${step.num}`}
              >
                <Card className="bg-card border-border shadow-card overflow-hidden">
                  <CardContent className="p-5">
                    <div className="relative mb-4">
                      <img
                        src={step.img}
                        alt={stepLabels[idx].title()}
                        className="w-full rounded-lg object-cover"
                        style={{ maxHeight: "320px", objectPosition: "top" }}
                      />
                      <span
                        className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                        style={{ backgroundColor: "oklch(0.62 0.065 18)" }}
                      >
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-2 text-base">
                      {stepLabels[idx].title()}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {stepLabels[idx].desc()}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span
            className="font-script text-2xl"
            style={{ color: "oklch(0.75 0.072 68)" }}
          >
            C &amp; E
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Submission Form Section */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-2xl md:text-3xl text-center mb-10 text-foreground"
          >
            {t.formTitle}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto"
          >
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-8"
                      data-ocid="form.success_state"
                    >
                      <div className="text-4xl mb-4">&#128149;</div>
                      <p className="font-display text-lg text-foreground">
                        {t.successMessage}
                      </p>
                      <Button
                        variant="ghost"
                        className="mt-6 text-muted-foreground"
                        onClick={() => setSubmitted(false)}
                      >
                        Share more
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      data-ocid="form.panel"
                    >
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="font-body text-sm font-medium text-foreground"
                        >
                          {t.nameLabel}
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder={t.namePlaceholder}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="bg-background border-border"
                          data-ocid="form.input"
                        />
                        {formErrors.name && (
                          <p
                            className="text-xs text-destructive"
                            data-ocid="form.error_state"
                          >
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="link"
                          className="font-body text-sm font-medium text-foreground"
                        >
                          {t.linkLabel}
                        </Label>
                        <Input
                          id="link"
                          type="url"
                          placeholder={t.linkPlaceholder}
                          value={link}
                          onChange={(e) => setLink(e.target.value)}
                          className="bg-background border-border"
                          data-ocid="form.input"
                        />
                        {formErrors.link && (
                          <p
                            className="text-xs text-destructive"
                            data-ocid="form.error_state"
                          >
                            {formErrors.link}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="formPassword"
                          className="font-body text-sm font-medium text-foreground"
                        >
                          {t.passwordLabel}
                        </Label>
                        <Input
                          id="formPassword"
                          type="password"
                          placeholder={t.passwordPlaceholder}
                          value={formPassword}
                          onChange={(e) => setFormPassword(e.target.value)}
                          className="bg-background border-border"
                          data-ocid="form.input"
                        />
                        <p className="text-xs text-muted-foreground italic">
                          {t.passwordHint}
                        </p>
                        {formErrors.password && (
                          <p
                            className="text-xs text-destructive"
                            data-ocid="form.error_state"
                          >
                            {formErrors.password}
                          </p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitDisabled}
                        className="w-full font-body font-medium"
                        style={{
                          backgroundColor: "oklch(0.62 0.065 18)",
                          color: "white",
                        }}
                        data-ocid="form.submit_button"
                      >
                        {actorLoading
                          ? "..."
                          : addMutation.isPending
                            ? "..."
                            : t.submitButton}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-primary text-lg">&#10022;</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Links Section */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-2xl md:text-3xl text-center mb-10 text-foreground"
          >
            {t.linksTitle}
          </motion.h2>

          <div className="max-w-lg mx-auto">
            <AnimatePresence mode="wait">
              {!isUnlocked ? (
                <motion.div
                  key="lock"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Card className="bg-card border-border shadow-card">
                    <CardContent className="p-8 text-center">
                      <div className="text-4xl mb-4">&#128274;</div>
                      <p className="text-muted-foreground mb-6 text-sm">
                        {t.passwordRequired}
                      </p>
                      <div className="space-y-3">
                        <Input
                          type="password"
                          placeholder={t.passwordPlaceholder}
                          value={unlockPassword}
                          onChange={(e) => setUnlockPassword(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                          className="bg-background border-border text-center"
                          data-ocid="links.input"
                        />
                        <p className="text-xs text-muted-foreground italic">
                          {t.passwordHint}
                        </p>
                        {unlockError && (
                          <p
                            className="text-xs text-destructive"
                            data-ocid="links.error_state"
                          >
                            {unlockError}
                          </p>
                        )}
                        <Button
                          onClick={handleUnlock}
                          className="w-full"
                          style={{
                            backgroundColor: "oklch(0.75 0.072 68)",
                            color: "white",
                          }}
                          data-ocid="links.primary_button"
                        >
                          {t.unlockButton}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="unlocked"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {submissions.length === 0 ? (
                    <div
                      className="text-center py-12 text-muted-foreground"
                      data-ocid="links.empty_state"
                    >
                      <div className="text-3xl mb-3">&#128247;</div>
                      <p className="font-display italic">{t.emptyState}</p>
                    </div>
                  ) : (
                    submissions.map((sub, idx) => (
                      <motion.div
                        key={`${sub.name}-${sub.link}`}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.07 }}
                        data-ocid={`links.item.${idx + 1}`}
                      >
                        <Card className="bg-card border-border shadow-xs hover:shadow-card transition-shadow">
                          <CardContent className="p-5 flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <p className="font-display font-semibold text-foreground truncate">
                                {sub.name}
                              </p>
                              <p className="text-xs text-muted-foreground truncate mt-0.5">
                                {sub.link}
                              </p>
                            </div>
                            <a
                              href={sub.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 text-sm font-medium hover:underline"
                              style={{ color: "oklch(0.62 0.065 18)" }}
                              data-ocid={`links.link.${idx + 1}`}
                            >
                              {t.viewLink}
                            </a>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-8 py-10 text-center">
        <p
          className="font-script text-3xl"
          style={{ color: "oklch(0.75 0.072 68)" }}
        >
          Charlotte &amp; Elias
        </p>
        <p className="mt-3 text-xs text-muted-foreground">{t.footerNote}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
