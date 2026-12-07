import { useToast } from "@/hooks/use-toast";
import PriceQuoteForm, { type FormValues } from "../../PriceQuoteForm";
import { supabase } from "@/integrations/supabase/client";

const DESTINATION_NAME = "Hengill Ultra 2027";

const Hengill27PricingSection = () => {
  const { toast } = useToast();

  const handleStripeCheckout = async (data: FormValues) => {
    const { data: result, error } = await supabase.functions.invoke('create-deposit-checkout', {
      body: {
        destinationName: DESTINATION_NAME,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        preferredDistance: data.preferredDistance,
        participants: data.participants,
        accommodationPreference: data.accommodationPreference,
        returnPath: '/destinations/hengill27',
      },
    });

    if (error || !result?.url) {
      toast({
        title: "Fejl",
        description: "Kunne ikke oprette betaling. Prøv venligst igen.",
        variant: "destructive",
      });
      throw new Error("Checkout failed");
    }

    sessionStorage.setItem('deposit_booking_data', JSON.stringify({
      destination: DESTINATION_NAME,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      preferredDistance: data.preferredDistance,
      participants: data.participants,
      accommodationPreference: data.accommodationPreference,
    }));

    window.location.href = result.url;
  };

  return (
    <div className="text-left">
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl bg-stone p-4">
          <p className="text-sm text-charcoal/60 mb-2">Delt dobbeltværelse</p>
          <p className="font-cabinet text-3xl font-bold text-charcoal">14.500 kr</p>
          <p className="text-xs text-charcoal/60 mt-1">Pr. person · inkl. moms</p>
        </div>
        <div className="rounded-xl bg-stone p-4">
          <p className="text-sm text-charcoal/60 mb-2">Solo på dobbeltværelse</p>
          <p className="font-cabinet text-3xl font-bold text-charcoal">18.200 kr</p>
          <p className="text-xs text-charcoal/60 mt-1">Pr. person · inkl. moms</p>
        </div>
      </div>
      <p className="text-sm text-charcoal/70 mb-6">
        På delt dobbeltværelse deler du med en anden deltager fra din egen gruppe og skal booke mindst to personer.
        Rejser du alene, vælger du solo på dobbeltværelse og får værelset for dig selv.
      </p>
      <PriceQuoteForm
        destinationName={DESTINATION_NAME}
        availableDistances={["5km", "10km", "26km", "53km", "106km"]}
        depositPercentage={50}
        onSubmitOverride={handleStripeCheckout}
        customInfoText="Reservér din plads ved at betale 5.000 DKK i depositum pr. billet. Vi vender personligt tilbage inden for 48 timer på hverdage med en bekræftelse, og det resterende beløb opkræves 60 dage før afrejse."
        getSubmitButtonLabel={(p) => `Betal ${(5000 * p).toLocaleString('da-DK')} DKK i depositum`}
      />
    </div>
  );
};

export default Hengill27PricingSection;
