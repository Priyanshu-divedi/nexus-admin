import { useMemo, useState } from "react";
import { UserRound, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Page, PageHeader, PrimaryButton, Card, Field, Avatar, inputClass, useToast } from "./ui";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

const strengthMeta = [
  { label: "Too short", color: "bg-rose-500" },
  { label: "Weak", color: "bg-rose-500" },
  { label: "Fair", color: "bg-amber-500" },
  { label: "Good", color: "bg-emerald-500" },
  { label: "Strong", color: "bg-emerald-600" },
];

const getStrength = (pw) => {
  if (!pw) return -1;
  if (pw.length < 8) return 0;
  let score = 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
};

const Toggle = ({ checked, onChange, label, description }) => (
  <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
    <div>
      <p className="text-sm font-medium text-ink">{label}</p>
      <p className="text-sm text-mute">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-accent" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          checked ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  </div>
);

/* Two-column section: what it is on the left, the controls on the right */
const Section = ({ title, description, children }) => (
  <section className="grid gap-4 py-8 first:pt-0 md:grid-cols-3 md:gap-10">
    <div>
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <p className="mt-1 text-sm text-mute">{description}</p>
    </div>
    <div className="md:col-span-2">{children}</div>
  </section>
);

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    currentPassword: "",
    password: "",
  });
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [prefs, setPrefs] = useState({ orders: true, weekly: true, marketing: false });
  const [toast, showToast] = useToast();

  const strength = useMemo(() => getStrength(formData.password), [formData.password]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const profileChanged = name !== user.name || email.toLowerCase() !== user.email;
    const passwordChanged = formData.password.length > 0;

    if (passwordChanged && !formData.currentPassword) {
      showToast("Enter your current password to set a new one", "error");
      return;
    }

    setSaving(true);
    try {
      if (profileChanged) {
        const data = await api.put("/api/auth/profile", { name, email });
        updateUser(data.user);
      }
      if (passwordChanged) {
        await api.put("/api/auth/password", {
          currentPassword: formData.currentPassword,
          newPassword: formData.password,
        });
      }
      showToast(profileChanged || passwordChanged ? "Changes saved" : "Nothing to save");
      setFormData((prev) => ({ ...prev, currentPassword: "", password: "" }));
      setShowPassword(false);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page>
      <PageHeader title="Settings" subtitle="Manage your account preferences." />

      <form onSubmit={handleSubmit}>
        <Card className="divide-y divide-line px-5 py-8 sm:px-8">
          <Section title="Profile" description="Your name and email appear on reports and notifications.">
            <div className="mb-5 flex items-center gap-4">
              <Avatar name={formData.name || "A"} size="h-14 w-14" text="text-base" />
              <p className="text-sm text-mute">Your initials are used as your avatar.</p>
            </div>
            <div className="space-y-4">
              <Field label="Full name" icon={UserRound}>
                <input name="name" value={formData.name} onChange={handleChange} required className={inputClass} />
              </Field>
              <Field label="Email" icon={Mail}>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} />
              </Field>
            </div>
          </Section>

          <Section title="Password" description="Leave this blank to keep your current password.">
            <div className="mb-4">
              <Field label="Current password" icon={Lock}>
                <input
                  type="password"
                  name="currentPassword"
                  autoComplete="current-password"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Only needed to set a new password"
                  className={inputClass}
                />
              </Field>
            </div>
            <Field label="New password" icon={Lock} hint="Use at least 8 characters.">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter a new password"
                minLength={8}
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-ink"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </Field>

            {strength >= 0 && (
              <div className="mt-3">
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition ${
                        i <= strength ? strengthMeta[strength].color : "bg-line"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-mute">
                  Strength: <span className="font-medium text-ink">{strengthMeta[strength].label}</span>
                </p>
              </div>
            )}
          </Section>

          <Section title="Notifications" description="Choose which updates you get.">
            <div className="divide-y divide-line">
              <Toggle
                checked={prefs.orders}
                onChange={(v) => setPrefs({ ...prefs, orders: v })}
                label="New orders"
                description="Get notified when an order comes in."
              />
              <Toggle
                checked={prefs.weekly}
                onChange={(v) => setPrefs({ ...prefs, weekly: v })}
                label="Weekly summary"
                description="An email each week with your key numbers."
              />
              <Toggle
                checked={prefs.marketing}
                onChange={(v) => setPrefs({ ...prefs, marketing: v })}
                label="Product updates"
                description="News about new features."
              />
            </div>
          </Section>

          <div className="flex justify-end pt-6">
            <PrimaryButton type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </PrimaryButton>
          </div>
        </Card>
      </form>

      {toast}
    </Page>
  );
};

export default Settings;
