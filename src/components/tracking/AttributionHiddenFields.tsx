import { useEffect, useState } from "react";

import { attributionPayload, storedEmail } from "@/lib/attribution";

/**
 * Hidden attribution fields (utm_*, tid, click ids) plus the normalized email
 * captured earlier in the funnel. They ride along with any form or webhook
 * payload so the CRM updates the existing social/DM contact instead of
 * creating a duplicate one. `contact_id` is never emitted.
 */
export function AttributionHiddenFields({ formId }: { formId: string }) {
  const [fields, setFields] = useState<Record<string, string>>({});

  useEffect(() => {
    const payload = attributionPayload();
    const email = storedEmail();
    setFields(email ? { ...payload, email } : payload);
  }, []);

  return (
    <div hidden aria-hidden="true" data-attribution-form={formId}>
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} readOnly />
      ))}
    </div>
  );
}
