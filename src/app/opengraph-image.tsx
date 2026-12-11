
import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt =
    "Naveen Tanwar - Java Full Stack Developer Portfolio";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
    const response = await fetch(
        "https://naveen34.vercel.app/images/profile/profile.png"
    );

    if (!response.ok) {
        throw new Error("Unable to load Naveen's profile image.");
    }

    const profileImage = await response.arrayBuffer();
    const profileBase64 = Buffer.from(profileImage).toString("base64");

    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    position: "relative",
                    width: "1200px",
                    height: "630px",
                    overflow: "hidden",
                    background: "#090909",
                    color: "#f5f3ed",
                    fontFamily: "Arial",
                    padding: "48px",
                }}
            >
                {/* Background Grid */}
                <div
                    style={{
                        display: "flex",
                        position: "absolute",
                        inset: 0,
                        opacity: 0.15,
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* Original Hero Content */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "650px",
                        position: "relative",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            fontSize: 32,
                            fontWeight: 800,
                            letterSpacing: "-1px",
                        }}
                    >
                        Naveen<span style={{ color: "#d9b86c" }}>.</span>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            marginTop: 35,
                            color: "#d9b86c",
                            fontSize: 16,
                            fontWeight: 700,
                            letterSpacing: "3px",
                        }}
                    >
                        JAVA FULL STACK DEVELOPER
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            marginTop: 16,
                            fontSize: 57,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            letterSpacing: "-2px",
                        }}
                    >
                        <span>Turning Ideas Into</span>
                        <span style={{ color: "#d9b86c" }}>
                            Powerful Digital
                        </span>
                        <span style={{ color: "#d9b86c" }}>
                            Experiences.
                        </span>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            marginTop: 22,
                            maxWidth: 620,
                            fontSize: 18,
                            lineHeight: 1.5,
                            color: "#aaa9a4",
                        }}
                    >
                        I am Naveen Tanwar, an independent Java Full Stack
                        Developer building modern, reliable, and scalable
                        web applications.
                    </div>

                    {/* Technologies */}
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 9,
                            marginTop: 24,
                        }}
                    >
                        {[
                            "Java",
                            "Spring Boot",
                            "React.js",
                            "Next.js",
                            "PostgreSQL",
                            "AI Integration",
                        ].map((tech) => (
                            <div
                                key={tech}
                                style={{
                                    display: "flex",
                                    padding: "9px 12px",
                                    border: "1px solid #37352f",
                                    borderRadius: 20,
                                    color: "#d5d2ca",
                                    fontSize: 12,
                                    background: "#151513",
                                }}
                            >
                                {tech}
                            </div>
                        ))}
                    </div>

                    {/* Availability */}
                    <div
                        style={{
                            display: "flex",
                            marginTop: 24,
                            color: "#d9b86c",
                            fontSize: 16,
                            fontWeight: 700,
                        }}
                    >
                        Available for Freelance Opportunities
                    </div>

                    <div
                        style={{
                            display: "flex",
                            marginTop: 13,
                            color: "#77756f",
                            fontSize: 14,
                        }}
                    >
                        naveen34.vercel.app
                    </div>
                </div>

                {/* Original Profile Visual */}
                <div
                    style={{
                        display: "flex",
                        position: "absolute",
                        right: 20,
                        top: 50,
                        width: 465,
                        height: 565,
                        alignItems: "flex-end",
                        justifyContent: "center",
                    }}
                >
                    {/* Profile Background */}
                    <div
                        style={{
                            display: "flex",
                            position: "absolute",
                            bottom: 0,
                            width: 380,
                            height: 445,
                            borderRadius: "220px 220px 12px 12px",
                            background:
                                "linear-gradient(180deg, #594a2b 0%, #292318 100%)",
                            border: "1px solid rgba(217,184,108,0.3)",
                        }}
                    />

                    {/* Blue Glow */}
                    <div
                        style={{
                            display: "flex",
                            position: "absolute",
                            top: 5,
                            left: 30,
                            width: 380,
                            height: 380,
                            borderRadius: 200,
                            background:
                                "radial-gradient(circle, rgba(14,165,233,0.25), transparent 70%)",
                        }}
                    />

{/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        alt="Naveen Tanwar, Java Full Stack Developer"
                        src={`data:image/png;base64,${profileBase64}`}
                        width={430}
                        height={540}
                        style={{
                            display: "flex",
                            position: "absolute",
                            bottom: 0,
                            width: 430,
                            height: 540,
                            objectFit: "contain",
                            objectPosition: "bottom",
                        }}
                    />

                    {/* Open to Work */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            position: "absolute",
                            top: 105,
                            right: 0,
                            padding: "13px 16px",
                            borderRadius: 13,
                            background: "#171815",
                            border: "1px solid #304b3c",
                            color: "#f5f3ed",
                            fontSize: 13,
                        }}
                    >
                        <span style={{ color: "#34d399" }}>
                            Currently
                        </span>
                        <span style={{ fontWeight: 700, marginTop: 5 }}>
                            Open to Work
                        </span>
                    </div>

                    {/* Core Stack */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            position: "absolute",
                            bottom: 55,
                            left: 0,
                            padding: "13px 16px",
                            borderRadius: 13,
                            background: "#171815",
                            border: "1px solid #285064",
                            color: "#f5f3ed",
                            fontSize: 13,
                        }}
                    >
                        <span style={{ color: "#aaa9a4" }}>
                            Core Stack
                        </span>
                        <span style={{ fontWeight: 700, marginTop: 5 }}>
                            Java · Spring Boot
                        </span>
                    </div>

                    {/* AI Integration */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            position: "absolute",
                            bottom: 160,
                            right: 0,
                            padding: "13px 16px",
                            borderRadius: 13,
                            background: "#171815",
                            border: "1px solid #51406c",
                            color: "#f5f3ed",
                            fontSize: 13,
                        }}
                    >
                        <span style={{ color: "#aaa9a4" }}>
                            Specialization
                        </span>
                        <span style={{ fontWeight: 700, marginTop: 5 }}>
                            AI Integration
                        </span>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
