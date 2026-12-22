import { RateCalculator } from "../RateCalculator";
import { Heading } from "../Text";

export function Invoice() {
  return (
    <section id="invoice" aria-label="Invoice Calculator" className="invoice pad">
      <div className="wrap invoice-row">
        <figure data-reveal="">
          <div className="invoice-pages">
            <img src="/img/invoice-panel.webp" alt="The workbook’s control panel, with buttons for selling, stock, products, prices and tools" width={1500} height={925} loading="lazy" className="invoice-panel" />
            <img src="/img/invoice-real.webp" alt="A sample invoice for ten products by the carton, with a grand total of 13,240.80 cedis" width={1600} height={1266} loading="lazy" className="invoice-sheet" />
          </div>
          <figcaption className="caption">The control panel and an invoice, with sample details</figcaption>
        </figure>
        <div className="invoice-words">
          <Heading>Invoice Calculator</Heading>
          <p className="lead">An Excel workbook for traders who buy in CFA and sell in cedis. Pick the product and the cartons, and it prices the invoice and saves a PDF to send on WhatsApp.</p>
          <RateCalculator />
        </div>
      </div>
    </section>
  );
}
