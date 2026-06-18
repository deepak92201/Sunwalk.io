export type Service = {
  id: string;
  title: string;
  shortDescription: string;
  details: string[];
};

export const services: Service[] = [
  {
    id: "supplier-sourcing",
    title: "Supplier Sourcing",
    shortDescription:
      "We find and vet trusted manufacturers in China that match your product needs and budget.",
    details: [
      "Identify factories that match your product specs and quality bar",
      "Vet suppliers for reliability before you ever commit",
      "Negotiate pricing on your behalf using established factory relationships",
    ],
  },
  {
    id: "product-sampling",
    title: "Sample-to-Bulk Guidance",
    shortDescription:
      "From your first sample to a full bulk order, we walk the process with you end to end.",
    details: [
      "Arrange product samples before you commit to a bulk run",
      "Quality-check samples against your requirements",
      "Plan and manage the transition from sample to bulk production",
    ],
  },
  {
    id: "custom-packaging",
    title: "Custom Packaging & Private Label",
    shortDescription:
      "Launch your own branded product with custom packaging and private-label manufacturing.",
    details: [
      "Source custom packaging designed around your brand",
      "Connect with private-label manufacturers for your product line",
      "Coordinate branding details directly with the factory",
    ],
  },
  {
    id: "import-consulting",
    title: "Import & Logistics Consulting",
    shortDescription:
      "Practical guidance on importing into Canada — from first order to ongoing supply.",
    details: [
      "Guidance on the import process from China to Canada",
      "Worldwide shipping support coordination",
      "Ongoing advice as your sourcing needs scale up",
    ],
  },
];
