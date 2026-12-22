import { Facts, Heading } from "../Text";

export function Hills() {
  return (
    <section id="hills" aria-label="Hills Educational Consult" className="hills pad">
      <div className="wrap">
        <div className="head-row">
          <Heading>Hills Educational Consult</Heading>
          <div>
            <p className="lead">An education company in Kumasi and Accra. We built its website and the system behind it.</p>
            <a href="https://hillseducationalconsult.com" className="text-link">hillseducationalconsult.com</a>
          </div>
        </div>
        <div className="hills-pictures" data-reveal="">
          <div className="hills-home wipe glare">
            <img src="/img/hills-home.webp" alt="Hills Educational Consult home page in navy and gold, with the company seal" width={2000} height={1250} loading="lazy" />
          </div>
          <div className="hills-books wipe glare">
            <img src="/img/hills-books.webp" alt="Hills publications page showing its teaching strategy books" width={1440} height={1800} loading="lazy" />
          </div>
        </div>
        <Facts
          items={[
            ["Schools buy online", "Mock exam and prediction papers, with receipts and delivery tracking."],
            ["A shelf of 22 books", "Titles for Basic 1 to 6, JHS and BECE, ready to order."],
            ["Run from one place", "Staff handle orders, payments, job applications and announcements in a private console."],
          ]}
        />
      </div>
    </section>
  );
}
