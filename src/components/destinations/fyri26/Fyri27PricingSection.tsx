import { useToast } from "@/hooks/use-toast";
import PriceQuoteForm, { type FormValues } from "../../PriceQuoteForm";
import { supabase } from "@/integrations/supabase/client";
import { FYRI27_BOOKING, fyri27DepositTotal } from "@/config/fyri27Booking";

const formatPrice = (price: number) => price.toLocaleString("da-DK");

const Fyri27PricingSection = () => {
  const { toast } = useToast();

  const handleStripeCheckout = async (data: FormValues) => {
    const { data: result, error } = await supabase.functions.invoke("create-deposit-checkout", {
      body: {
        destinationName: FYRI27_BOOKING.destinationName,
        ...data,
        returnPath: FYRI27_BOOKING.returnPath,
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

    window.location.href = result.url;
  };

  return (
    <div className="text-left">
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl bg-stone p-4">
          <p className="text-sm text-charcoal/60 mb-2">Delt dobbeltværelse</p>
          <p className="font-cabinet text-3xl font-bold text-charcoal">{formatPrice(FYRI27_BOOKING.sharedPrice)} kr</p>
          <p className="text-xs text-charcoal/60 mt-1">Pr. person · inkl. moms</p>
        </div>
        <div className="rounded-xl bg-stone p-4">
          <p className="text-sm text-charcoal/60 mb-2">Soloværelse</p>
          <p className="font-cabinet text-3xl font-bold text-charcoal">{formatPrice(FYRI27_BOOKING.soloPrice)} kr</p>
          <p className="text-xs text-charcoal/60 mt-1">Pr. person · inkl. moms</p>
        </div>
      </div>
      <p className="text-sm text-charcoal/70 mb-6">
        På delt dobbeltværelse deler du med en anden deltager fra din egen gruppe og skal booke mindst to personer.
        Rejser du alene, vælger du soloværelse og får værelset for dig selv.
      </p>
      <PriceQuoteForm
        destinationName={FYRI27_BOOKING.destinationName}
        availableDistances={FYRI27_BOOKING.distances}
        accommodationOptions={[
          { value: "shared", label: `Delt dobbeltværelse — ${formatPrice(FYRI27_BOOKING.sharedPrice)} kr pr. person` },
          { value: "single", label: `Soloværelse — ${formatPrice(FYRI27_BOOKING.soloPrice)} kr pr. person` },
        ]}
        onSubmitOverride={handleStripeCheckout}
        customInfoText={`Reservér din plads ved at betale ${formatPrice(FYRI27_BOOKING.depositPerPerson)} DKK i depositum pr. person. Vi vender personligt tilbage inden for 48 timer på hverdage med en bekræftelse. Restbeløbet opkræves 60 dage før afrejse.`}
        getSubmitButtonLabel={(participants) => `Betal ${formatPrice(fyri27DepositTotal(participants))} DKK i depositum`}
      />
    </div>
  );
};

export default Fyri27PricingSection;