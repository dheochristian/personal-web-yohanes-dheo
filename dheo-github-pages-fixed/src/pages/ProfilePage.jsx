import Icon from "../components/ui/Icon";
import { socials } from "../data/contact";
import { profileDetails } from "../data/profile";
import { card } from "../styles/classNames";
import { asset } from "../utils/asset";

export default function ProfilePage() {
    return (
        <>
            <section className="rounded-[28px] border border-line bg-[#e9f2ff] p-6 sm:p-10">
                <p className="text-sm font-bold uppercase tracking-[.14em] text-brand">
                    Profil
                </p>

                <img
                    src={asset("profile-photo.jpeg")}
                    alt="Foto Dheo Christian"
                    className="my-4 size-48 rounded-[22px] border border-line object-cover sm:size-64"
                />

                <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-.055em] sm:text-6xl">
                    Dheo Christian
                </h1>
                <p className="mt-3 text-base text-muted">
                    Technician, content creator, dan mahasiswa Sastra Jepang.
                </p>
            </section>
            <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
                <div className="grid gap-4">
                    {profileDetails.map((detail) => (
                        <section
                            key={detail.title}
                            className={`${card} p-5 sm:p-6`}
                        >
                            <h2 className="mb-4 flex items-center gap-3 font-display text-xl font-extrabold">
                                <span className="grid size-10 place-items-center rounded-xl bg-[#e7f0ff] text-brand">
                                    <Icon name={detail.icon} />
                                </span>
                                {detail.title}
                            </h2>
                            <div className="grid gap-4">
                                {detail.entries.map((entry) => (
                                    <div
                                        key={entry.title}
                                        className="border-l-2 border-line pl-4"
                                    >
                                        <p className="font-bold">
                                            {entry.title}
                                        </p>
                                        {entry.note && (
                                            <p className="mt-1 text-sm leading-6 text-muted">
                                                {entry.note}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
                <section className={`${card} self-start p-5 sm:p-6`}>
                    <h2 className="font-display text-xl font-extrabold">
                        Media Sosial
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                        Terhubung dengan saya lewat platform berikut.
                    </p>
                    <div className="mt-4 grid gap-2">
                        {socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-14 items-center gap-3 rounded-xl border border-line p-3 hover:bg-paper"
                            >
                                <span className="text-brand">
                                    <Icon name={social.icon} />
                                </span>
                                <span className="min-w-0 grow">
                                    <span className="block text-sm font-bold">
                                        {social.name}
                                    </span>
                                    <span className="block break-all text-sm text-muted">
                                        {social.value}
                                    </span>
                                </span>
                                <Icon
                                    name="external"
                                    className="size-4 shrink-0 text-brand"
                                />
                            </a>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}
