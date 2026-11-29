import json
from pathlib import Path

OUTPUT = Path("nova-studio-page.json")


def item(tag, id, content=None, children=None, css=None, attrs=None,
         can_have_child=None):
    """Create a native ngx-page-builder IPageItem."""
    result = {
        "id": id,
        "tag": tag,
        "classList": [f"blk-{id}"],
    }

    if content is not None:
        result["content"] = content

    if children is not None:
        result["canHaveChild"] = True
        result["children"] = children
    elif can_have_child:
        result["canHaveChild"] = True

    if css:
        result["css"] = {"base": css}

    if attrs:
        result["options"] = {"attributes": attrs}

    return result


def text(id, value, css=None, tag="p"):
    return item(tag, id, content=value, css=css)


def button(id, label, href, primary=True):
    return item(
        "a",
        id,
        content=label,
        attrs={"href": href},
        css=(
            "display:inline-flex;align-items:center;justify-content:center;"
            "gap:10px;padding:14px 24px;border-radius:999px;"
            "font-size:14px;font-weight:700;text-decoration:none;"
            "transition:all .25s ease;"
            + (
                "background:var(--primary);color:white;"
                "box-shadow:0 8px 25px var(--primary-shadow);"
                if primary else
                "background:var(--surface);color:var(--text);"
                "border:1px solid var(--border);"
            )
        ),
    )


def image(id, src, alt, css=None):
    return item(
        "img",
        id,
        attrs={
            "src": src,
            "alt": alt,
            "loading": "lazy",
            "decoding": "async",
        },
        css=css or (
            "display:block;width:100%;height:100%;"
            "object-fit:cover;border-radius:inherit;"
        ),
    )


def card(id, children, css=None):
    return item(
        "div",
        id,
        children=children,
        css=css or (
            "background:var(--surface);border:1px solid var(--border);"
            "border-radius:var(--radius-lg);padding:26px;"
            "box-shadow:var(--shadow-card);"
            "transition:transform .25s ease,border-color .25s ease;"
        ),
    )


def section(id, children, css=None):
    return item(
        "section",
        id,
        children=children,
        css=css or (
            "width:100%;padding:100px 24px;"
            "background:var(--background);"
        ),
    )


def heading(id, value, css=None, tag="h2"):
    return text(
        id,
        value,
        css or (
            "font-size:clamp(30px,4vw,48px);"
            "line-height:1.25;font-weight:800;"
            "letter-spacing:-1.5px;color:var(--text);"
            "margin:0;"
        ),
        tag,
    )


def make_page():
    # ---------------------------------------------------------
    # HEADER
    # ---------------------------------------------------------

    logo = item(
        "a",
        "nova-logo",
        content="NOVA",
        attrs={"href": "#home", "aria-label": "NOVA Studio"},
        css=(
            "font-size:27px;font-weight:900;letter-spacing:-1.5px;"
            "color:var(--text);text-decoration:none;"
        ),
    )

    nav = item(
        "nav",
        "nova-navigation",
        children=[
            item("a", "nav-services", "خدمات ما", attrs={"href": "#services"},
                 css="color:var(--text-muted);text-decoration:none;font-size:14px;font-weight:600;"),
            item("a", "nav-portfolio", "نمونه‌کارها", attrs={"href": "#portfolio"},
                 css="color:var(--text-muted);text-decoration:none;font-size:14px;font-weight:600;"),
            item("a", "nav-platform", "امکانات", attrs={"href": "#platform"},
                 css="color:var(--text-muted);text-decoration:none;font-size:14px;font-weight:600;"),
            item("a", "nav-process", "مراحل همکاری", attrs={"href": "#process"},
                 css="color:var(--text-muted);text-decoration:none;font-size:14px;font-weight:600;"),
        ],
        css=(
            "display:flex;align-items:center;gap:34px;"
        ),
    )

    header = item(
        "header",
        "nova-header",
        children=[
            item(
                "div",
                "header-inner",
                children=[
                    logo,
                    nav,
                    button("header-cta", "شروع یک پروژه", "#contact"),
                ],
                css=(
                    "max-width:1240px;width:100%;margin:auto;"
                    "display:flex;align-items:center;justify-content:space-between;"
                    "gap:24px;"
                ),
            )
        ],
        css=(
            "position:relative;z-index:10;width:100%;"
            "padding:20px 5%;background:var(--header-bg);"
            "border-bottom:1px solid var(--border);"
        ),
    )

    # ---------------------------------------------------------
    # HERO
    # ---------------------------------------------------------

    hero_copy = item(
        "div",
        "hero-copy",
        children=[
            item(
                "div",
                "hero-eyebrow",
                content="طراحی وب‌سایت، فراتر از انتظار",
                css=(
                    "display:inline-flex;align-items:center;gap:9px;"
                    "padding:9px 15px;border:1px solid var(--border);"
                    "border-radius:999px;color:var(--primary);"
                    "background:var(--surface);font-size:13px;font-weight:700;"
                ),
            ),
            item(
                "h1",
                "hero-title",
                content="برای کسب‌وکارت، یک تجربهٔ دیجیتال متفاوت بساز.",
                css=(
                    "font-size:clamp(42px,6vw,76px);line-height:1.3;"
                    "font-weight:900;letter-spacing:-2.5px;"
                    "color:var(--text);margin:22px 0;"
                ),
            ),
            text(
                "hero-description",
                "از وب‌سایت شخصی و شرکتی تا فروشگاه آنلاین؛ "
                "ما تجربه‌ای طراحی می‌کنیم که هویت برندت را نشان دهد، "
                "اعتماد بسازد و مشتری را به اقدام دعوت کند.",
                (
                    "font-size:17px;line-height:2.1;"
                    "color:var(--text-muted);max-width:570px;"
                ),
            ),
            item(
                "div",
                "hero-actions",
                children=[
                    button("hero-primary", "پروژه‌ات را شروع کن", "#contact"),
                    button("hero-secondary", "دیدن نمونه‌کارها", "#portfolio", False),
                ],
                css="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;",
            ),
            item(
                "div",
                "hero-note",
                content="طراحی اختصاصی  ·  توسعه مدرن  ·  تجربه کاربری حرفه‌ای",
                css="margin-top:24px;color:var(--text-soft);font-size:12px;",
            ),
        ],
        css="display:flex;flex-direction:column;align-items:flex-start;",
    )

    hero_visual = item(
        "div",
        "hero-visual",
        children=[
            image(
                "hero-photo",
                "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
                "?auto=format&fit=crop&w=1400&q=85",
                "فضای کاری مدرن و خلاقانه",
                "width:100%;height:100%;min-height:490px;object-fit:cover;"
                "border-radius:30px;",
            ),
            card(
                "hero-floating-card",
                [
                    text("hero-floating-label", "یک ایده تا یک تجربه واقعی",
                         "font-size:12px;color:var(--text-muted);"),
                    text("hero-floating-title", "Your next digital chapter",
                         "font-size:18px;font-weight:800;color:var(--text);"),
                    text("hero-floating-detail", "Designed around your business",
                         "font-size:11px;color:var(--text-soft);"),
                ],
                (
                    "position:absolute;bottom:25px;right:25px;"
                    "width:260px;padding:20px;"
                    "background:var(--glass);backdrop-filter:blur(18px);"
                    "border:1px solid var(--glass-border);"
                    "border-radius:20px;"
                ),
            ),
        ],
        css=(
            "position:relative;width:100%;min-height:490px;"
            "border-radius:30px;overflow:hidden;"
        ),
    )

    hero = section(
        "hero-section",
        [
            item(
                "div",
                "hero-grid",
                children=[hero_copy, hero_visual],
                css=(
                    "max-width:1240px;margin:auto;display:grid;"
                    "grid-template-columns:1fr 1fr;align-items:center;gap:70px;"
                ),
            )
        ],
        "padding:90px 5% 110px;background:var(--hero-background);"
        "overflow:hidden;",
    )

    # ---------------------------------------------------------
    # TRUST STRIP
    # ---------------------------------------------------------

    trust = section(
        "trust-section",
        [
            text(
                "trust-caption",
                "یک وب‌سایت حرفه‌ای، نقطه شروع ارتباطی ماندگار با مشتریان شماست.",
                "text-align:center;color:var(--text-muted);font-size:14px;",
            ),
            item(
                "div",
                "trust-items",
                children=[
                    text("trust-one", "طراحی اختصاصی",
                         "font-weight:800;color:var(--text);font-size:15px;"),
                    text("trust-two", "تجربه کاربری",
                         "font-weight:800;color:var(--text);font-size:15px;"),
                    text("trust-three", "سئوی فنی",
                         "font-weight:800;color:var(--text);font-size:15px;"),
                    text("trust-four", "عملکرد سریع",
                         "font-weight:800;color:var(--text);font-size:15px;"),
                    text("trust-five", "توسعه مدرن",
                         "font-weight:800;color:var(--text);font-size:15px;"),
                ],
                css=(
                    "max-width:1100px;margin:35px auto 0;"
                    "display:flex;flex-wrap:wrap;justify-content:space-around;"
                    "align-items:center;gap:28px;"
                ),
            ),
        ],
        "padding:42px 5%;background:var(--surface);"
        "border-top:1px solid var(--border);border-bottom:1px solid var(--border);",
    )

    # ---------------------------------------------------------
    # SERVICES
    # ---------------------------------------------------------

    service_data = [
        (
            "service-personal",
            "01",
            "وب‌سایت شخصی",
            "برای متخصصان، مشاوران، هنرمندان و افرادی که می‌خواهند "
            "حضور حرفه‌ای و متمایزی در فضای آنلاین داشته باشند.",
            "از من بیشتر بدان",
        ),
        (
            "service-business",
            "02",
            "وب‌سایت شرکتی",
            "معرفی خدمات، نمایش اعتبار برند، جذب مشتری و ساختن "
            "یک تصویر حرفه‌ای از کسب‌وکار شما.",
            "معرفی کسب‌وکار",
        ),
        (
            "service-shop",
            "03",
            "فروشگاه اینترنتی",
            "تجربه خرید ساده و جذاب با دسته‌بندی محصولات، "
            "صفحات محصول و مسیر خرید بهینه.",
            "شروع فروش آنلاین",
        ),
        (
            "service-landing",
            "04",
            "لندینگ پیج",
            "صفحات هدفمند برای معرفی محصول، کمپین‌های تبلیغاتی "
            "و تبدیل بازدیدکننده به مشتری.",
            "معرفی محصول",
        ),
    ]

    service_cards = []

    for sid, number, title, description, link in service_data:
        service_cards.append(
            card(
                sid,
                [
                    text(
                        sid + "-number",
                        number,
                        "font-size:13px;font-weight:800;color:var(--primary);",
                    ),
                    heading(
                        sid + "-title",
                        title,
                        "font-size:23px;font-weight:800;color:var(--text);margin:25px 0 12px;",
                        "h3",
                    ),
                    text(
                        sid + "-description",
                        description,
                        "font-size:14px;line-height:2.1;color:var(--text-muted);",
                    ),
                    text(
                        sid + "-link",
                        link + "  ←",
                        "font-size:13px;font-weight:800;color:var(--primary);margin-top:24px;",
                    ),
                ],
            )
        )

    services = section(
        "services-section",
        [
            text(
                "services-eyebrow",
                "WHAT WE CREATE",
                "font-size:12px;letter-spacing:2px;color:var(--primary);"
                "font-weight:800;text-align:center;",
            ),
            heading(
                "services-title",
                "هر کسب‌وکاری، داستان دیجیتال خودش را دارد.",
                "font-size:clamp(30px,4vw,46px);font-weight:900;"
                "text-align:center;color:var(--text);margin:15px auto;",
            ),
            text(
                "services-description",
                "راهکار مناسب خودت را انتخاب کن؛ ما آن را به یک تجربه آنلاین تبدیل می‌کنیم.",
                "text-align:center;color:var(--text-muted);font-size:15px;",
            ),
            item(
                "div",
                "services-grid",
                children=service_cards,
                css=(
                    "max-width:1240px;margin:55px auto 0;"
                    "display:grid;grid-template-columns:repeat(4,minmax(0,1fr));"
                    "gap:18px;"
                ),
            ),
        ],
        "padding:105px 5%;background:var(--background);",
    )

    # ---------------------------------------------------------
    # PORTFOLIO
    # ---------------------------------------------------------

    projects = [
        (
            "project-fashion",
            "فروشگاه مد و پوشاک",
            "فروشگاه آنلاین · طراحی فروشگاهی",
            "photo-1441986300917-64674bd600d8",
        ),
        (
            "project-interior",
            "استودیو معماری",
            "وب‌سایت شرکتی · معرفی خدمات",
            "photo-1600210492486-724fe5c67fb0",
        ),
        (
            "project-tech",
            "برند تکنولوژی",
            "لندینگ پیج · معرفی محصول",
            "photo-1498050108023-c5249f4df085",
        ),
    ]

    project_cards = []

    for pid, title, category, photo in projects:
        project_cards.append(
            item(
                "article",
                pid,
                children=[
                    item(
                        "div",
                        pid + "-image-wrap",
                        children=[
                            image(
                                pid + "-image",
                                f"https://images.unsplash.com/{photo}"
                                "?auto=format&fit=crop&w=1000&q=85",
                                title,
                            )
                        ],
                        css=(
                            "height:300px;overflow:hidden;"
                            "border-radius:20px;background:var(--surface);"
                        ),
                    ),
                    heading(
                        pid + "-title",
                        title,
                        "font-size:20px;font-weight:800;color:var(--text);margin:18px 0 7px;",
                        "h3",
                    ),
                    text(
                        pid + "-category",
                        category,
                        "font-size:13px;color:var(--text-muted);",
                    ),
                ],
                css="min-width:0;",
            )
        )

    portfolio = section(
        "portfolio-section",
        [
            item(
                "div",
                "portfolio-heading",
                children=[
                    item(
                        "div",
                        "portfolio-heading-copy",
                        children=[
                            text(
                                "portfolio-eyebrow",
                                "SELECTED WORK",
                                "font-size:12px;letter-spacing:2px;color:var(--primary);font-weight:800;",
                            ),
                            heading(
                                "portfolio-title",
                                "نمونه‌هایی از دنیای دیجیتال ما",
                            ),
                            text(
                                "portfolio-description",
                                "هر پروژه با توجه به هویت، مخاطب و هدف کسب‌وکار طراحی می‌شود.",
                                "font-size:14px;color:var(--text-muted);margin-top:12px;",
                            ),
                        ],
                    ),
                    button("portfolio-button", "شروع پروژه مشابه", "#contact", False),
                ],
                css=(
                    "display:flex;align-items:end;justify-content:space-between;"
                    "gap:25px;max-width:1240px;margin:auto;"
                ),
            ),
            item(
                "div",
                "portfolio-grid",
                children=project_cards,
                css=(
                    "max-width:1240px;margin:45px auto 0;"
                    "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));"
                    "gap:25px;"
                ),
            ),
        ],
        "padding:105px 5%;background:var(--surface);",
    )

    # ---------------------------------------------------------
    # PLATFORM / BUILDER
    # ---------------------------------------------------------

    platform = section(
        "platform-section",
        [
            item(
                "div",
                "platform-layout",
                children=[
                    item(
                        "div",
                        "platform-visual",
                        children=[
                            image(
                                "platform-image",
                                "https://images.unsplash.com/photo-1558655146-d09347e92766"
                                "?auto=format&fit=crop&w=1200&q=85",
                                "طراحی رابط کاربری و صفحات وب",
                                "width:100%;height:100%;min-height:430px;"
                                "object-fit:cover;border-radius:26px;",
                            ),
                        ],
                        css="border-radius:26px;overflow:hidden;",
                    ),
                    item(
                        "div",
                        "platform-copy",
                        children=[
                            text(
                                "platform-eyebrow",
                                "A BETTER WAY TO BUILD",
                                "font-size:12px;letter-spacing:2px;color:var(--primary);font-weight:800;",
                            ),
                            heading(
                                "platform-title",
                                "وب‌سایتت را فقط طراحی نکن؛ آن را مدیریت کن.",
                                "font-size:clamp(32px,4vw,48px);line-height:1.4;"
                                "font-weight:900;color:var(--text);margin:18px 0;",
                            ),
                            text(
                                "platform-description",
                                "با ساختار ماژولار و قالب‌های قابل ویرایش، "
                                "تغییر و توسعه صفحات ساده‌تر می‌شود. "
                                "محتوا، تصاویر و بخش‌های سایت را متناسب با نیاز کسب‌وکارت مدیریت کن.",
                                "font-size:15px;line-height:2.2;color:var(--text-muted);",
                            ),
                            item(
                                "div",
                                "platform-features",
                                children=[
                                    text("feature-one", "✓  قالب‌های قابل ویرایش"),
                                    text("feature-two", "✓  طراحی واکنش‌گرا"),
                                    text("feature-three", "✓  ساختار ماژولار صفحات"),
                                    text("feature-four", "✓  توسعه‌پذیر و قابل سفارشی‌سازی"),
                                ],
                                css=(
                                    "display:grid;grid-template-columns:1fr 1fr;"
                                    "gap:18px;margin:28px 0;"
                                ),
                            ),
                            button("platform-cta", "درباره امکانات بیشتر بدان", "#contact"),
                        ],
                        css="display:flex;flex-direction:column;align-items:flex-start;",
                    ),
                ],
                css=(
                    "max-width:1240px;margin:auto;display:grid;"
                    "grid-template-columns:1fr 1fr;align-items:center;gap:65px;"
                ),
            ),
        ],
        "padding:105px 5%;background:var(--background);",
    )

    # ---------------------------------------------------------
    # TECHNOLOGY
    # ---------------------------------------------------------

    tech_cards = [
        ("tech-angular", "Angular 22", "رابط کاربری مدرن و ساختارمند"),
        ("tech-dotnet", ".NET 10", "زیرساخت قدرتمند سمت سرور"),
        ("tech-ssr", "SSR", "رندر سمت سرور برای صفحات وب"),
        ("tech-seo", "SEO Ready", "ساختار مناسب برای موتورهای جست‌وجو"),
    ]

    technology = section(
        "technology-section",
        [
            text(
                "technology-eyebrow",
                "BUILT WITH MODERN TECHNOLOGY",
                "font-size:12px;letter-spacing:2px;color:var(--primary);"
                "font-weight:800;text-align:center;",
            ),
            heading(
                "technology-title",
                "زیبایی در ظاهر؛ دقت در زیرساخت.",
                "font-size:clamp(30px,4vw,44px);font-weight:900;"
                "text-align:center;color:var(--text);margin:18px auto;",
            ),
            text(
                "technology-description",
                "تجربه کاربری خوب باید با معماری فنی مناسب همراه باشد.",
                "text-align:center;font-size:15px;color:var(--text-muted);",
            ),
            item(
                "div",
                "technology-grid",
                children=[
                    card(
                        tid,
                        [
                            heading(
                                tid + "-name",
                                name,
                                "font-size:24px;font-weight:900;color:var(--primary);",
                                "h3",
                            ),
                            text(
                                tid + "-description",
                                description,
                                "font-size:13px;line-height:2;color:var(--text-muted);margin-top:12px;",
                            ),
                        ],
                    )
                    for tid, name, description in tech_cards
                ],
                css=(
                    "max-width:1100px;margin:45px auto 0;"
                    "display:grid;grid-template-columns:repeat(4,minmax(0,1fr));"
                    "gap:18px;"
                ),
            ),
        ],
        "padding:95px 5%;background:var(--surface);",
    )

    # ---------------------------------------------------------
    # PROCESS
    # ---------------------------------------------------------

    process_steps = [
        ("step-01", "01", "شناخت نیاز", "اهداف، مخاطبان و نیازهای کسب‌وکار را مشخص می‌کنیم."),
        ("step-02", "02", "طراحی تجربه", "ساختار صفحات، مسیر کاربر و هویت بصری را شکل می‌دهیم."),
        ("step-03", "03", "توسعه وب‌سایت", "طرح را به یک وب‌سایت واکنش‌گرا و کاربردی تبدیل می‌کنیم."),
        ("step-04", "04", "تحویل و پشتیبانی", "پس از بررسی نهایی، سایت را آماده استفاده و توسعه می‌کنیم."),
    ]

    process = section(
        "process-section",
        [
            text(
                "process-eyebrow",
                "HOW WE WORK",
                "font-size:12px;letter-spacing:2px;color:var(--primary);"
                "font-weight:800;text-align:center;",
            ),
            heading(
                "process-title",
                "از ایده تا راه‌اندازی، قدم‌به‌قدم.",
                "font-size:clamp(30px,4vw,44px);font-weight:900;"
                "text-align:center;color:var(--text);margin:18px auto 50px;",
            ),
            item(
                "div",
                "process-grid",
                children=[
                    card(
                        sid,
                        [
                            text(
                                sid + "-number",
                                number,
                                "font-size:14px;font-weight:900;color:var(--primary);",
                            ),
                            heading(
                                sid + "-title",
                                title,
                                "font-size:19px;font-weight:800;color:var(--text);margin:18px 0 10px;",
                                "h3",
                            ),
                            text(
                                sid + "-description",
                                description,
                                "font-size:13px;line-height:2;color:var(--text-muted);",
                            ),
                        ],
                    )
                    for sid, number, title, description in process_steps
                ],
                css=(
                    "max-width:1240px;margin:auto;display:grid;"
                    "grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;"
                ),
            ),
        ],
        "padding:100px 5%;background:var(--background);",
    )

    # ---------------------------------------------------------
    # CONTACT CTA
    # ---------------------------------------------------------

    contact = section(
        "contact-section",
        [
            item(
                "div",
                "contact-panel",
                children=[
                    text(
                        "contact-eyebrow",
                        "LET'S CREATE SOMETHING GREAT",
                        "font-size:12px;letter-spacing:2px;color:var(--accent);font-weight:800;",
                    ),
                    heading(
                        "contact-title",
                        "ایده‌ای داری؟ بیایید آن را به واقعیت تبدیل کنیم.",
                        "font-size:clamp(32px,4.5vw,54px);font-weight:900;"
                        "line-height:1.4;color:white;margin:18px auto;",
                    ),
                    text(
                        "contact-description",
                        "برای شروع، درباره کسب‌وکارت و چیزی که در ذهن داری با ما صحبت کن.",
                        "font-size:15px;line-height:2;color:rgba(255,255,255,.75);",
                    ),
                    button(
                        "contact-button",
                        "برای شروع گفتگو آماده‌ام  ←",
                        "mailto:hello@example.com",
                    ),
                    text(
                        "contact-note",
                        "hello@example.com",
                        "font-size:13px;color:rgba(255,255,255,.65);margin-top:20px;",
                    ),
                ],
                css=(
                    "max-width:1240px;margin:auto;text-align:center;"
                    "padding:85px 30px;border-radius:32px;"
                    "background:var(--contact-background);"
                    "overflow:hidden;"
                ),
            ),
        ],
        "padding:80px 5%;background:var(--background);",
    )

    # ---------------------------------------------------------
    # FOOTER
    # ---------------------------------------------------------

    footer = item(
        "footer",
        "nova-footer",
        children=[
            item(
                "div",
                "footer-inner",
                children=[
                    item(
                        "div",
                        "footer-brand",
                        children=[
                            text(
                                "footer-logo",
                                "NOVA",
                                "font-size:28px;font-weight:900;letter-spacing:-1px;color:var(--text);",
                                "div",
                            ),
                            text(
                                "footer-description",
                                "ایده‌های شما، تجربه‌های دیجیتال متفاوت.",
                                "font-size:13px;line-height:2;color:var(--text-muted);",
                            ),
                        ],
                    ),
                    item(
                        "div",
                        "footer-links",
                        children=[
                            item("a", "footer-link-services", "خدمات",
                                 attrs={"href": "#services"},
                                 css="color:var(--text-muted);text-decoration:none;font-size:13px;"),
                            item("a", "footer-link-work", "نمونه‌کارها",
                                 attrs={"href": "#portfolio"},
                                 css="color:var(--text-muted);text-decoration:none;font-size:13px;"),
                            item("a", "footer-link-contact", "تماس با ما",
                                 attrs={"href": "#contact"},
                                 css="color:var(--text-muted);text-decoration:none;font-size:13px;"),
                        ],
                        css="display:flex;flex-wrap:wrap;gap:25px;",
                    ),
                ],
                css=(
                    "max-width:1240px;margin:auto;display:flex;"
                    "align-items:center;justify-content:space-between;"
                    "gap:30px;"
                ),
            ),
            item(
                "div",
                "footer-bottom",
                children=[
                    text(
                        "footer-copyright",
                        "© NOVA Studio — تمامی حقوق محفوظ است.",
                        "font-size:12px;color:var(--text-soft);",
                    ),
                    text(
                        "footer-made",
                        "Designed with purpose.",
                        "font-size:12px;color:var(--text-soft);",
                    ),
                ],
                css=(
                    "max-width:1240px;margin:35px auto 0;padding-top:22px;"
                    "border-top:1px solid var(--border);"
                    "display:flex;justify-content:space-between;gap:20px;"
                ),
            ),
        ],
        css="padding:55px 5%;background:var(--surface);",
    )

    # ---------------------------------------------------------
    # MAIN
    # ---------------------------------------------------------

    main = item(
        "main",
        "nova-main",
        children=[
            hero,
            trust,
            services,
            portfolio,
            platform,
            technology,
            process,
            contact,
        ],
        css="width:100%;overflow:hidden;",
    )

    # ---------------------------------------------------------
    # RESPONSIVE AND GLOBAL CSS
    # ---------------------------------------------------------

    stylesheet = r"""
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap');

:root {
  --primary: #635bff;
  --primary-shadow: rgba(99,91,255,.24);
  --accent: #b9f36a;
  --background: #f8f9fc;
  --surface: #ffffff;
  --text: #15172a;
  --text-muted: #72778a;
  --text-soft: #999daf;
  --border: #e9eaf1;
  --header-bg: rgba(255,255,255,.92);
  --hero-background: #f4f3ff;
  --glass: rgba(255,255,255,.88);
  --glass-border: rgba(255,255,255,.65);
  --contact-background: linear-gradient(125deg,#25234f,#5148c9);
  --radius-lg: 24px;
  --shadow-card: 0 15px 45px rgba(28,32,75,.055);
  --container-max: 1240px;
  font-family: 'Vazirmatn', sans-serif;
  color-scheme: light;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 30px;
}

body {
  margin: 0;
  direction: rtl;
  background: var(--background);
  color: var(--text);
  font-family: 'Vazirmatn', sans-serif;
  line-height: 1.8;
}

a {
  cursor: pointer;
}

a:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 4px;
}

.blk-nova-header {
  position: sticky !important;
  top: 0;
}

.blk-services-grid > *,
.blk-technology-grid > *,
.blk-process-grid > * {
  min-width: 0;
}

.blk-hero-visual {
  isolation: isolate;
}

.blk-hero-floating-card {
  z-index: 2;
}

.blk-portfolio-grid article img {
  transition: transform .5s cubic-bezier(.2,.7,.2,1);
}

.blk-portfolio-grid article:hover img {
  transform: scale(1.055);
}

.blk-services-grid > *:hover,
.blk-process-grid > *:hover {
  transform: translateY(-6px);
  border-color: var(--primary);
}

.blk-header-inner nav a:hover,
.blk-footer-links a:hover {
  color: var(--primary) !important;
}

.blk-contact-button {
  background: var(--accent) !important;
  color: #20213c !important;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #10111b;
    --surface: #171925;
    --text: #f3f3fb;
    --text-muted: #a4a7bb;
    --text-soft: #777c92;
    --border: #292c3d;
    --header-bg: rgba(17,18,29,.94);
    --hero-background: #19182c;
    --glass: rgba(28,29,44,.91);
    --glass-border: rgba(255,255,255,.1);
    --contact-background: linear-gradient(125deg,#211f48,#38318f);
    --shadow-card: 0 15px 45px rgba(0,0,0,.18);
    color-scheme: dark;
  }
}

@media (max-width: 1199.98px) {
  .blk-hero-grid {
    gap: 35px !important;
  }

  .blk-services-grid,
  .blk-technology-grid,
  .blk-process-grid {
    grid-template-columns: repeat(2,minmax(0,1fr)) !important;
  }

  .blk-platform-layout {
    gap: 35px !important;
  }
}

@media (max-width: 991.98px) {
  .blk-header-inner {
    flex-wrap: wrap;
  }

  .blk-header-inner nav {
    order: 3;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
  }

  .blk-hero-grid,
  .blk-platform-layout {
    grid-template-columns: 1fr !important;
  }

  .blk-hero-copy {
    order: 1;
  }

  .blk-hero-visual {
    order: 2;
  }

  .blk-hero-visual,
  .blk-hero-photo {
    min-height: 390px !important;
  }

  .blk-portfolio-grid {
    grid-template-columns: repeat(2,minmax(0,1fr)) !important;
  }
}

@media (max-width: 767.98px) {
  .blk-nova-header {
    padding: 14px 18px !important;
  }

  .blk-header-inner {
    gap: 12px !important;
  }

  .blk-header-inner nav {
    gap: 14px;
    justify-content: flex-start;
    overflow-x: auto;
    flex-wrap: nowrap;
    padding: 8px 0;
  }

  .blk-header-inner nav a {
    white-space: nowrap;
    font-size: 12px !important;
  }

  .blk-header-inner > a:last-child {
    padding: 10px 15px !important;
    font-size: 12px !important;
  }

  .blk-hero-section,
  .blk-services-section,
  .blk-portfolio-section,
  .blk-platform-section,
  .blk-technology-section,
  .blk-process-section {
    padding: 65px 18px !important;
  }

  .blk-hero-grid {
    gap: 32px !important;
  }

  .blk-hero-title {
    font-size: 42px !important;
    letter-spacing: -1.5px !important;
  }

  .blk-hero-visual,
  .blk-hero-photo {
    min-height: 320px !important;
  }

  .blk-hero-floating-card {
    right: 12px !important;
    bottom: 12px !important;
    width: min(240px,85%) !important;
  }

  .blk-services-grid,
  .blk-technology-grid,
  .blk-process-grid,
  .blk-portfolio-grid {
    grid-template-columns: 1fr !important;
  }

  .blk-portfolio-heading {
    align-items: flex-start !important;
    flex-direction: column !important;
  }

  .blk-platform-features {
    grid-template-columns: 1fr !important;
  }

  .blk-contact-section {
    padding: 45px 18px !important;
  }

  .blk-contact-panel {
    padding: 55px 20px !important;
  }

  .blk-footer-inner,
  .blk-footer-bottom {
    align-items: flex-start !important;
    flex-direction: column !important;
  }
}

@media (max-width: 360px) {
  .blk-hero-title {
    font-size: 35px !important;
  }

  .blk-hero-actions {
    flex-direction: column !important;
    width: 100%;
  }

  .blk-hero-actions a {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
"""

    # ---------------------------------------------------------
    # CSS VARIABLES
    # ---------------------------------------------------------

    css_variables = [
        {"type": "Color", "name": "primary", "value": "#635bff"},
        {"type": "Color", "name": "accent", "value": "#b9f36a"},
        {"type": "Color", "name": "background", "value": "#f8f9fc"},
        {"type": "Color", "name": "surface", "value": "#ffffff"},
        {"type": "Color", "name": "text", "value": "#15172a"},
        {"type": "Color", "name": "text-muted", "value": "#72778a"},
        {"type": "Color", "name": "border", "value": "#e9eaf1"},
        {"type": "Gradient", "name": "contact-background",
         "value": "linear-gradient(125deg,#25234f,#5148c9)"},
        {"type": "Text", "name": "font-family",
         "value": "'Vazirmatn', sans-serif"},
        {"type": "Number", "name": "container-max", "value": "1240px"},
        {"type": "Number", "name": "section-y", "value": "100px"},
        {"type": "Number", "name": "radius-lg", "value": "24px"},
        {"type": "Text", "name": "shadow-card",
         "value": "0 15px 45px rgba(28,32,75,.055)"},
    ]

    return {
        "config": {
            "title": "NOVA Studio | طراحی وب‌سایت حرفه‌ای",
            "description": "طراحی و توسعه وب‌سایت‌های شخصی، شرکتی و فروشگاهی",
            "direction": "rtl",
            "lang": "fa",
            "fontFamily": "'Vazirmatn', sans-serif",
            "colorScheme": "auto",
            "baseFontSize": 16,
            "backgroundColor": "#f8f9fc",
            "color": "#15172a",
        },
        "data": [
            {
                "order": 0,
                "config": {
                    "title": "خانه",
                    "path": "/",
                    "direction": "rtl",
                    "lang": "fa",
                },
                "headerItems": [],
                "bodyItems": [
                    header,
                    main,
                    footer,
                ],
                "footerItems": [],
            }
        ],
        "styles": [
            {
                "name": "nova-theme.css",
                "data": stylesheet,
            }
        ],
        "cssVariables": css_variables,
    }


def validate_page(document):
    """Basic structural checks before writing the JSON file."""
    assert set(document.keys()) == {
        "config", "data", "styles", "cssVariables"
    }

    assert len(document["data"]) == 1

    page = document["data"][0]
    assert page["headerItems"] == []
    assert page["footerItems"] == []

    body = page["bodyItems"]
    assert len(body) == 3
    assert body[0]["tag"] == "header"
    assert body[1]["tag"] == "main"
    assert body[2]["tag"] == "footer"

    seen_ids = set()

    void_tags = {"img", "input", "hr", "br"}

    def walk(node):
        node_id = node.get("id")

        if node_id:
            assert node_id not in seen_ids, f"Duplicate ID: {node_id}"
            seen_ids.add(node_id)

        if node.get("css"):
            assert f"blk-{node_id}" in node.get("classList", []), (
                f"Missing class blk-{node_id}"
            )

        children = node.get("children", [])

        if node["tag"] in void_tags:
            assert not children, f"Void element has children: {node['tag']}"

        if children:
            assert node.get("canHaveChild") is True, (
                f"Missing canHaveChild on {node_id}"
            )

        for child in children:
            walk(child)

    for root in body:
        walk(root)

    return len(seen_ids)


if __name__ == "__main__":
    page = make_page()
    element_count = validate_page(page)

    OUTPUT.write_text(
        json.dumps(page, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print("=" * 55)
    print("NOVA Studio page generated successfully.")
    print(f"Output: {OUTPUT.resolve()}")
    print(f"Elements: {element_count}")
    print(f"Stylesheets: {len(page['styles'])}")
    print(f"CSS variables: {len(page['cssVariables'])}")
    print("=" * 55)