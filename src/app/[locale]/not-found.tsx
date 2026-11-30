import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/routing";

export default async function NotFound() {
    const t = await getTranslations("notFound");

    return (
        <main className="d-flex align-items-center justify-content-center text-center py-5 min-vh-100">
            <div className="col-lg-6 mx-auto px-3">
                <Image
                    src="/images/not_found.svg"
                    alt={t("imageAlt")}
                    width={320}
                    height={240}
                    className="d-block mx-auto mb-4 h-auto"
                    style={{ width: "40%", objectFit: "contain" }}
                    priority
                />

                <h1 className="fsz-40 fw-bold text-white mb-3">
                    {t("title")}
                </h1>

                <p className="text-white-50 mb-4">
                    {t("description")}
                </p>

                <Link
                    href="/"
                    className="butn gradient_butn px-5 mx-auto"
                >
                    <div className="txt">
                        <span>{t("backToHome")}</span>
                    </div>
                </Link>
            </div>
        </main>
    );
}
