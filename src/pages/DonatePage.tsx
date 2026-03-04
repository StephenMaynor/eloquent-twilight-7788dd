import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Heart, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const presetAmounts = [25, 50, 100, 250, 500];

const DonatePage = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const params = new URLSearchParams(window.location.search);
  const isSuccess = params.get("success") === "true";

  const effectiveAmount = isCustom ? (Number(customAmount) || null) : selectedAmount;

  const handleSelectPreset = (a: number) => {
    setSelectedAmount(a);
    setIsCustom(false);
    setCustomAmount("");
  };

  const handleCustomFocus = () => {
    setIsCustom(true);
    setSelectedAmount(null);
  };

  const handleDonate = async () => {
    if (!effectiveAmount || effectiveAmount < 1) {
      toast.error("Please select or enter a donation amount (minimum $1).");
      return;
    }
    if (effectiveAmount > 100000) {
      toast.error("Maximum donation amount is $100,000.");
      return;
    }
    if (!donorName.trim() || !email.trim()) {
      toast.error("Please enter your name and email.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-donation-checkout", {
        body: { amount: Math.round(effectiveAmount), donor_name: donorName.trim(), email: email.trim() },
      });

      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to start checkout");
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-lg mx-auto">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
                Thank You for Your Donation!
              </h1>
              <p className="text-muted-foreground font-body mb-6">
                Your generous contribution helps us continue serving American Indian senior citizens across North Carolina.
              </p>
              <Button asChild>
                <a href="/">Return Home</a>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Support Our Mission
            </h1>
            <div className="geometric-divider w-48 mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              Your generous donation helps us continue serving American Indian senior citizens
              across North Carolina.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-xl p-8 md:p-12 shadow-elevated">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground">Make a Donation</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="font-body font-medium text-foreground mb-3">Select an amount:</p>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {presetAmounts.map((a) => (
                      <button
                        key={a}
                        onClick={() => handleSelectPreset(a)}
                        className={`py-3 px-4 border-2 rounded-lg font-heading font-semibold transition-colors ${
                          selectedAmount === a && !isCustom
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
                        }`}
                      >
                        ${a}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-body font-medium text-foreground mb-2">Or enter a custom amount:</p>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
                    <Input
                      type="number"
                      min={1}
                      max={100000}
                      placeholder="Enter amount"
                      className={`pl-7 ${isCustom ? "ring-2 ring-primary border-primary" : ""}`}
                      value={customAmount}
                      onFocus={handleCustomFocus}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setIsCustom(true);
                        setSelectedAmount(null);
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Input
                    placeholder="Your full name"
                    maxLength={100}
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                  />
                  <Input
                    type="email"
                    placeholder="Your email address"
                    maxLength={255}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="text-center pt-4">
                  <p className="text-muted-foreground font-body text-sm mb-4">
                    Donations are processed securely via Stripe. The NC Indian Senior Citizen Coalition is a 501(c)(3) nonprofit organization.
                  </p>
                  <Button
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    onClick={handleDonate}
                    disabled={loading || !effectiveAmount}
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    ) : (
                      <Heart className="w-5 h-5 mr-2" />
                    )}
                    Donate ${effectiveAmount || "..."} Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DonatePage;
