import { SiteLayout } from "./presentation/layout/SiteLayout";
import { ContactSection } from "./presentation/sections/ContactSection";
import ContactCenterButton from "./presentation/layout/ContactCenterButton";

export default function App() {
  return (
    <>
    <SiteLayout>
      <ContactSection />
    </SiteLayout>
    <ContactCenterButton/>
    </>
  );
}
