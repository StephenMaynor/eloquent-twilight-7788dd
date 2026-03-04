import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle, Loader2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const RegistrationConfirmation = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState<"loading" | "paid" | "failed">("loading");
  const [registration, setRegistration] = useState<any>(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus("failed");
      return;
    }

    const verify = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("verify-registration-payment", {
          body: { session_id: sessionId },
        });

        if (error || !data || data.status !== "paid") {
          setStatus("failed");
          return;
        }

        // Fetch the registration details
        const { data: reg } = await supabase
          .from("registrations")
          .select("*")
          .eq("id", data.registration_id)
          .single();

        if (reg) setRegistration(reg);
        setStatus("paid");
      } catch {
        setStatus("failed");
      }
    };

    verify();
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto text-center">
            {status === "loading" && (
              <div className="space-y-4">
                <Loader2 className="w-16 h-16 text-primary mx-auto animate-spin" />
                <h1 className="font-heading text-2xl font-bold text-foreground">Verifying Payment...</h1>
                <p className="text-muted-foreground font-body">Please wait while we confirm your payment.</p>
              </div>
            )}

            {status === "paid" && (
              <div className="space-y-6">
                <CheckCircle className="w-20 h-20 text-primary mx-auto" />
                <h1 className="font-heading text-3xl font-bold text-foreground">Payment Confirmed!</h1>
                <p className="text-muted-foreground font-body">
                  Thank you for your registration. A confirmation has been recorded.
                </p>

                {registration && (
                  <div className="bg-card rounded-xl p-6 shadow-soft text-left space-y-3 mt-6">
                    <h3 className="font-heading font-bold text-foreground">Registration Details</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm font-body">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="text-foreground">{registration.first_name} {registration.last_name}</span>
                      <span className="text-muted-foreground">Email:</span>
                      <span className="text-foreground">{registration.email}</span>
                      <span className="text-muted-foreground">Type:</span>
                      <span className="text-foreground">{registration.type}</span>
                      <span className="text-muted-foreground">Amount Paid:</span>
                      <span className="text-foreground font-semibold">${registration.amount_paid?.toFixed(2) || registration.amount_due?.toFixed(2)}</span>
                      <span className="text-muted-foreground">Status:</span>
                      <span className="text-primary font-semibold">{registration.status}</span>
                    </div>
                    {registration.stripe_receipt_url && (
                      <a
                        href={registration.stripe_receipt_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:underline font-body block mt-2"
                      >
                        View Stripe Receipt →
                      </a>
                    )}
                  </div>
                )}

                <div className="flex gap-3 justify-center mt-6">
                  <Button asChild variant="outline">
                    <Link to="/">Return Home</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/conference">Conference Info</Link>
                  </Button>
                </div>
              </div>
            )}

            {status === "failed" && (
              <div className="space-y-6">
                <XCircle className="w-20 h-20 text-destructive mx-auto" />
                <h1 className="font-heading text-3xl font-bold text-foreground">Payment Issue</h1>
                <p className="text-muted-foreground font-body">
                  We couldn't verify your payment. If you were charged, please contact us and we'll resolve it.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button asChild variant="outline">
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/">Return Home</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RegistrationConfirmation;
