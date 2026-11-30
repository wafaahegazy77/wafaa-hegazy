/*
 * Global 404 for requests that never reach a locale
 * (e.g. unknown paths the middleware does not handle).
 * It renders its own <html>/<body> because the root layout is a pass-through.
 */
export default function GlobalNotFound() {
    return (
        <html lang="en">
            <body
                style={{
                    margin: 0,
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#030303",
                    color: "#fff",
                    fontFamily: "Arial, Helvetica, sans-serif",
                    textAlign: "center",
                    padding: "40px 20px",
                }}
            >
                <main>
                    <h1 style={{ fontSize: "48px", margin: "0 0 12px" }}>404</h1>

                    <p style={{ opacity: 0.7, margin: "0 0 24px" }}>
                        Page not found — الصفحة غير موجودة
                    </p>

                    <a href="/" style={{ color: "#4169E1" }}>
                        Back to Home — العودة للرئيسية
                    </a>
                </main>
            </body>
        </html>
    );
}
