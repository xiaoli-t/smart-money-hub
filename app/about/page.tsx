export const metadata = {
  title: "About — Smart Money Hub",
  description:
    "Learn about Smart Money Hub — our mission, who we are, and why we're passionate about making personal finance simple and accessible.",
};

export default function AboutPage() {
  return (
    <div className="container-main py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900">About Smart Money Hub</h1>

        <div className="mt-8 prose prose-lg prose-gray max-w-none">
          <p className="text-xl text-gray-600 leading-relaxed">
            We believe personal finance should be simple, practical, and
            accessible to everyone — regardless of where you are starting from.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">Our Mission</h2>
          <p>
            The financial world is full of jargon, conflicting advice, and
            products designed to confuse you. Our mission is to cut through the
            noise and give you clear, actionable advice that helps you make
            better money decisions.
          </p>
          <p>
            Whether you are trying to pay off debt, save for a big goal, start
            investing, or just figure out where your paycheck goes each month —
            we have got you covered.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">
            What You&apos;ll Find Here
          </h2>
          <ul>
            <li>
              <strong>Step-by-step guides</strong> that walk you through
              everything from creating your first budget to opening an
              investment account.
            </li>
            <li>
              <strong>Honest comparisons</strong> of financial products and
              tools, with pros and cons clearly laid out.
            </li>
            <li>
              <strong>Practical tips</strong> you can actually use — not
              theoretical advice from people who have never lived on a tight
              budget.
            </li>
            <li>
              <strong>No get-rich-quick schemes.</strong> We focus on proven
              strategies that build wealth over time.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">
            Who Writes This?
          </h2>
          <p>
            Hi, I&apos;m Alex — the person behind Smart Money Hub. I am not a
            financial advisor or a Wall Street expert. I am someone who has made
            money mistakes, learned from them, and became passionate about
            helping others avoid the same pitfalls.
          </p>
          <p>
            Every article on this site is thoroughly researched and written to
            be as helpful as possible. I believe the best financial advice is
            the kind you can actually follow — not the kind that looks good on
            paper but falls apart in real life.
          </p>

          <div className="mt-12 p-6 bg-primary-50 rounded-xl border border-primary-100">
            <h3 className="text-lg font-bold text-primary-900">
              Important Disclaimer
            </h3>
            <p className="text-sm text-primary-800 mt-2">
              Smart Money Hub provides educational content only. We are not
              financial advisors, and nothing on this site should be taken as
              professional financial advice. Always do your own research and
              consider consulting a qualified professional before making major
              financial decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
