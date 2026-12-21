import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full max-w-screen- mx-auto p-4 md:py-8">
      <hr className="my-6 border-default sm:mx-auto lg:my-8 text-gray-500" />

      <div className="sm:flex sm:items-center sm:justify-between">
        <Link
          href="/"
          className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
        >
          <span className="text-heading self-center text-2xl font-extrabold whitespace-nowrap">
            Happy Travels
          </span>
        </Link>

        <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
          <li>
            <Link href="/about" className="hover:underline me-4 md:me-6">
              About
            </Link>
          </li>
          <li>
            <Link
              href="/privacy-policy"
              className="hover:underline me-4 md:me-6"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/licensing" className="hover:underline me-4 md:me-6">
              Licensing
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <hr className="my-6 border-default sm:mx-auto lg:my-8 text-gray-500" />

      <span className="block text-sm text-body sm:text-center">
        {/* {"\u00A9"}is used for copyright symbole */}
        {"\u00A9"} {new Date().getFullYear()}{" "}
        <Link href="/" className="hover:underline font-semibold">
          Happy Travels
        </Link>
        . All Rights Reserved.
      </span>
    </footer>
  );
};

export default Footer;
