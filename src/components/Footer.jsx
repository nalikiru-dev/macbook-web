const footerSections = [
    {
        title: "Explore Mac",
        links: [
            { label: "Explore All Mac", href: "https://www.apple.com/mac/" },
            { label: "MacBook Neo", href: "https://www.apple.com/macbook-neo/" },
            { label: "MacBook Air", href: "https://www.apple.com/macbook-air/" },
            { label: "MacBook Pro", href: "https://www.apple.com/macbook-pro/" },
            { label: "iMac", href: "https://www.apple.com/imac/" },
            { label: "Mac mini", href: "https://www.apple.com/mac-mini/" },
            { label: "Mac Studio", href: "https://www.apple.com/mac-studio/" },
            { label: "Displays", href: "https://www.apple.com/displays/" },
            { label: "Compare Mac", href: "https://www.apple.com/mac/compare/" },
            { label: "Switch from PC to Mac", href: "https://www.apple.com/mac/mac-does-that/" },
        ],
    },
    {
        title: "Shop Mac",
        links: [
            { label: "Shop Mac", href: "https://www.apple.com/us/shop/goto/buy_mac" },
            { label: "Mac Accessories", href: "https://www.apple.com/us/shop/goto/mac/accessories" },
            { label: "Apple Trade In", href: "https://www.apple.com/us/shop/goto/trade_in#mac" },
            { label: "Financing", href: "https://www.apple.com/us/shop/goto/payment_plan" },
            { label: "Personal Setup", href: "https://www.apple.com/us/shop/goto/personal_setup" },
        ],
    },
    {
        title: "More from Mac",
        links: [
            { label: "Mac Support", href: "https://support.apple.com/mac?cid=gn-ols-mac-psp-prodfly" },
            { label: "AppleCare", href: "https://www.apple.com/applecare/?filter=mac" },
            { label: "macOS 27 Preview", href: "https://www.apple.com/os/macos/" },
            { label: "Apple Intelligence", href: "https://www.apple.com/apple-intelligence/" },
            { label: "Apps by Apple", href: "https://www.apple.com/apps/" },
            { label: "Apple Creator Studio", href: "https://www.apple.com/apple-creator-studio/" },
            { label: "Better with iPhone", href: "https://www.apple.com/macos/continuity/" },
            { label: "iCloud+", href: "https://www.apple.com/icloud/" },
            { label: "Mac for Business", href: "https://www.apple.com/business/mac/" },
            { label: "Education", href: "https://www.apple.com/education/" },
        ],
    },
];

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div>
                    <h2 className="footer-title">Mac</h2>
                </div>

                <div className="footer-columns">
                    {footerSections.map(({ title, links }) => (
                        <div key={title}>
                            <h3>{title}</h3>
                            <ul>
                                {links.map(({ label, href }) => (
                                    <li key={label}>
                                        <a href={href}>{label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <hr />

            <div className="footer-apple">
                <div className="footer-apple-copy">
                    <h2>Apple Footer</h2>
                    <p>
                        Financing available to qualified customers, subject to credit approval and credit limit, and requires you to select Apple Card Monthly Installments (ACMI) as your payment type at checkout at Apple. Financing terms vary by product. Taxes and shipping on items purchased using ACMI are subject to your card’s variable APR, not the ACMI 0% APR. ACMI is not available for purchases made at special storefronts or when using such special discounts in-store at Apple, except ACMI is available at the Education storefront and with the Education discount. The last month’s payment for each product will be the product’s purchase price, less all other payments at the monthly payment amount. ACMI is subject to change at any time for any reason, including but not limited to installment term lengths and eligible products. See the <a href="https://www.goldmansachs.com/terms-and-conditions/Apple-Card-Customer-Agreement.pdf">Apple Card Customer Agreement</a> for more information about ACMI.
                    </p>
                    <p>
                        <strong>
                            Available to current and newly accepted college students and their parents, as well as faculty, staff, and homeschool teachers of all grade levels. See <a href="https://www.apple.com/us-edu/shop/goto/salespolicies/edu">Terms</a> for more information.
                        </strong>
                    </p>
                    <p>
                        ◊ Apple Card Monthly Installments (ACMI) is a 0% APR payment option that is only available if you select it at checkout in the U.S. for eligible products purchased at Apple Store locations, <a href="https://www.apple.com/">apple.com</a>, the Apple Store app, or by calling 1‑800‑MY‑APPLE, and is subject to credit approval and credit limit. See <a href="https://support.apple.com/102730">here</a> for more information about eligible products. Existing customers: See your Customer Agreement for your variable APR. As of January 1, 2026, the variable APR on new Apple Card accounts ranges from 17.49% to 27.74%. You must elect to use ACMI at checkout. If you buy an ACMI‑eligible product with a one-time payment on Apple Card at checkout, that purchase is subject to your Apple Card’s variable APR, not the ACMI 0% APR. Taxes and shipping on items purchased using ACMI are subject to your Apple Card’s variable APR, not the ACMI 0% APR. In order to buy an iPhone with ACMI, you must select one of the following carriers (prepaid carrier plans are not supported): AT&T, Boost Mobile, T‑Mobile, or Verizon. An iPhone purchased with ACMI is always unlocked, so you can switch carriers at any time, subject to your carrier’s terms. ACMI is not available for purchases made at the following special storefronts or when using these discounts in-store at Apple: Apple Employee Purchase Plan; participating corporate Employee Purchase Programs; Apple at Work for small businesses; Government and Veterans and Military Purchase Programs; or on refurbished devices. The last month’s payment for each product will be the product’s purchase price, less all other payments at the monthly payment amount. ACMI is subject to change at any time for any reason, including but not limited to installment term lengths and eligible products. See the <a href="https://www.goldmansachs.com/terms-and-conditions/Apple-Card-Customer-Agreement.pdf">Apple Card Customer Agreement</a> for more information about ACMI. To access and use all Apple Card features and products available only to Apple Card users, you must add Apple Card to Wallet on an iPhone or iPad that supports and has the latest version of iOS or iPadOS. Apple Card is subject to credit approval, available only for qualifying applicants in the United States, and issued by Goldman Sachs Bank USA, Salt Lake City Branch.
                    </p>
                    <p>
                        Apple Payments Services LLC, a subsidiary of Apple Inc., is a service provider of Goldman Sachs Bank USA for Apple Card and Savings accounts. Neither Apple Inc. nor Apple Payments Services LLC is a bank.
                    </p>
                    <p>
                        All communications from Apple and Goldman Sachs Bank USA about Apple Card (including transactional and marketing communications) and customer service support are available in English. Certain communications about Apple Card can be viewed in another language depending on your device language settings. If you reside in the U.S. Virgin Islands, American Samoa, Guam, Northern Mariana Islands, or U.S. Minor Outlying Islands, please call Goldman Sachs at 877-255-5923 with questions about Apple Card.
                    </p>
                </div>

                <ol className="footer-apple-list">
                    <li>Testing conducted by Apple in September 2025 using preproduction 14-inch MacBook Pro systems with Apple M5, 10-core CPU, 10-core GPU, 32GB of unified memory, and 4TB SSD, as well as production 14-inch MacBook Pro systems with Apple M4, 10-core CPU, 10-core GPU, and 32GB of unified memory, and production 13-inch MacBook Pro systems with Apple M1, 8-core CPU, 8-core GPU, and 16GB of unified memory, all configured with 2TB SSD. Time to first token measured with a 16K-token prompt using an 8-billion parameter model with 4-bit weights and FP16 activations, mlx-lm, and prerelease MLX framework. Performance tests are conducted using specific computer systems and reflect the approximate performance of MacBook Pro.</li>
                    <li>In temperatures less than 25° C.</li>
                    <li>Testing conducted by Apple in September 2025 using preproduction 14-inch MacBook Pro systems with Apple M5, 10-core CPU, 10-core GPU, 32GB of unified memory, and 4TB SSD, and production 1.7GHz quad-core Intel Core i7-based 13-inch MacBook Pro systems with Intel Iris Plus Graphics 645, 16GB of RAM, and 16GB of unified memory. AI performance tested with Adobe Premiere Pro (Beta) v25.6.0, using Enhance Speech and a 60-minute WAV file. Performance tests are conducted using specific computer systems and reflect the approximate performance of MacBook Pro.</li>
                    <li>Battery life varies by use and configuration; see <a href="https://www.apple.com/batteries">apple.com/batteries</a> for more information.</li>
                    <li>Testing conducted by Apple in September 2025 using preproduction 14-inch MacBook Pro systems with Apple M5, 10-core CPU, 10-core GPU, 32GB of unified memory, and 1TB SSD. Wireless web battery life tested by browsing 25 popular websites while connected to Wi-Fi. Video streaming battery life tested with 1080p content in Safari. Display brightness set to 8 clicks from the bottom and keyboard backlight was off. Battery life varies by use and configuration. See <a href="https://www.apple.com/batteries">apple.com/batteries</a> for more information.</li>
                    <li>Wi‑Fi 7 available in countries and regions where supported.</li>
                    <li>Testing conducted by Apple in January and February 2026 using preproduction 16-inch MacBook Pro systems with Apple M5 Pro, 18-core CPU, 18-core GPU, 48GB of unified memory, and 1TB SSD; and production 16-inch MacBook Pro systems with Apple M4 Pro, 14-core CPU, 20-core GPU, and 48GB of unified memory, both configured with 4TB SSD. Wireless web battery life tested by browsing 25 popular websites while connected to Wi-Fi. Video streaming battery life tested with 1080p content in Safari. Display brightness set to 8 clicks from the bottom and keyboard backlight was off. Battery life varies by use and configuration. See <a href="https://www.apple.com/batteries">apple.com/batteries</a> for more information.</li>
                    <li>Testing conducted by Apple in January and February 2026 using preproduction 16-inch MacBook Pro systems with Apple M5 Pro, 18-core CPU, 20-core GPU, 64GB of unified memory, and 4TB SSD, as well as production 16-inch MacBook Pro systems with Apple M4 Pro, 14-core CPU, 20-core GPU, and 48GB of unified memory, both configured with 4TB SSD. Performance tests are conducted using specific computer systems and reflect the approximate performance of MacBook Pro.</li>
                    <li>Testing conducted by Apple in September 2025 using preproduction 14-inch MacBook Pro systems with Apple M5, 10-core CPU, 10-core GPU, 32GB of unified memory, and 4TB SSD, as well as production 14-inch MacBook Pro systems with Apple M4, 10-core CPU, 10-core GPU, and 32GB of unified memory, and production 13-inch MacBook Pro systems with Apple M1, 8-core CPU, 8-core GPU, and 16GB of unified memory, all configured with 2TB SSD. Tested with Topaz Video v1.0.0 using the built-in benchmark. Performance tests are conducted using specific computer systems and reflect the approximate performance of MacBook Pro.</li>
                    <li>Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least the age of majority to be eligible for credit or credit. Actual value is based on receipt of a qualifying device. More details are available from Apple’s trade-in partner for trade-in and recycling of eligible devices.</li>
                    <li>Available on Mac computers with Apple silicon and Intel-based Mac computers with a T2 Security Chip. Requires that your iPhone and Mac are signed in with the same Apple Account using two-factor authentication, your iPhone and Mac are near each other and have Bluetooth and Wi-Fi turned on, and your Mac is not using AirPlay or Sidecar. Some iPhone features may not be compatible with iPhone Mirroring.</li>
                    <li>Requires that your iPhone, with an active carrier plan, and Mac are signed in with the same Apple Account, your iPhone and Mac are near each other, signed in to FaceTime, have Wi-Fi turned on, and are connected to the same network.</li>
                    <li>Testing conducted by Apple in January and February 2026 using preproduction 16-inch MacBook Pro systems with Apple M5 Max, 18-core CPU, 40-core GPU, and 128GB of unified memory, as well as production 16-inch MacBook Pro systems with Apple M4 Max, 16-core CPU, 40-core GPU, and 128GB of unified memory, all configured with 8TB SSD. Tested with FIO 3.41, 1024KB request size, 10GB test file, and IO depth=8. Performance tests are conducted using specific computer systems and reflect the approximate performance of MacBook Pro.</li>
                </ol>

                <div className="footer-apple-bottom">
                    <div className="space-y-2 text-xs text-white/80 max-lg:text-sm">
                        <p>Some features, applications, and services may not be available in all regions or all languages.</p>
                        <p>Some features require an Apple Account, compatible hardware, and compatible internet access or cellular network; additional fees and terms may apply.</p>
                        <p>Some apps may require a subscription.</p>
                    </div>

                    <div className="space-y-2 text-xs text-white/80 max-lg:text-sm">
                        <p>More ways to shop: <a href="https://www.apple.com/retail/">Find an Apple Store</a> or <a href="https://locate.apple.com/">other retailer</a> near you. Or call <a href="tel:1-800-692-7753">1-800-MY-APPLE</a> (1-800-692-7753).</p>
                        <p>Copyright © 2026 Apple Inc. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
