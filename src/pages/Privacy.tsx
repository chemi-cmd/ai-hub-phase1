import LegalPage from "../components/LegalPage";

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p><b className="text-white">Information we collect.</b> Account details (name, email), the prompts you submit to AI tools, generated results, and usage counts.</p>
      <p><b className="text-white">How we use it.</b> To run the service, enforce usage limits, provide generation history, process payments, and prevent abuse.</p>
      <p><b className="text-white">Third parties.</b> Prompts are sent to Google Gemini to generate results. Payments are handled by Razorpay; we never store card numbers or CVVs. Data is stored with Supabase.</p>
      <p><b className="text-white">Your data.</b> You can request access to or deletion of your data by contacting us at the support email (to be added before launch).</p>
      <p><b className="text-white">Security.</b> Access to your data is restricted to your account using authentication and row-level security.</p>
    </LegalPage>
  );
}
