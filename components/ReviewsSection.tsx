import Image from "next/image";
import styles from "./ReviewsSection.module.css";

interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  bgColor: string;
}

const ROW_ONE_REVIEWS: ReviewItem[] = [
  {
    id: "lisa",
    quote:
      "“Finding designer clothes that fit a Doberman's deep chest without restricting movement used to be impossible. Pawshion's custom sizing nailed Love's measurements on the first try! The fabric is so soft and chic.”",
    author: "Lisa & Love",
    role: "Dog mom to Love the Doberman · Seoul",
    avatar: "/reviews/lisa.svg",
    bgColor: "#FFAAA6", // Soft Coral / Peach (matching reference photo top-left)
  },
  {
    id: "rose",
    quote:
      "“As a pet parent to a rescue with sensitive skin, I appreciate the organic, breathable fabrics. Hank's Blue Picnic Bandana and knit jumper are our go-to for daily walks. Plus, the packaging is beautiful—perfect for gifting too!”",
    author: "Rosé & Hank",
    role: "Pet parent to Hank · Seoul & Paris",
    avatar: "/reviews/rose.svg",
    bgColor: "#FED5B7", // Warm Apricot (matching reference photo top-center)
  },
  {
    id: "lewis",
    quote:
      "“Roscoe travels everywhere with me in the F1 paddock. Pawshion's breathable mesh harness and varsity jackets keep him looking legendary and cool even under the summer track heat. Vegan materials too—unbeatable!”",
    author: "Lewis Hamilton & Roscoe",
    role: "Dad to Roscoe the Bulldog · Monaco",
    avatar: "/reviews/lewis.svg",
    bgColor: "#FEF08A", // Buttercup Yellow (matching reference photo top-right)
  },
  {
    id: "kao",
    quote:
      "“The holiday Starry Night cape and Christmas knitwear are pure magic! Kaitom loves wearing them and moves so freely. Super fast international shipping and customer care that genuinely adores pets.”",
    author: "Kao Supassra & Kaitom",
    role: "Actress & Mom to Kaitom the Coton de Tulear · Bangkok",
    avatar: "/reviews/kao.svg",
    bgColor: "#BCE7D0", // Soft Mint Green (matching reference photo bottom-left)
  },
];

const ROW_TWO_REVIEWS: ReviewItem[] = [
  {
    id: "cardib",
    quote:
      "“Okurrr! Fluffy refuses to walk outside unless she's rocking her Pawshion Colorpop hoodie. The plush lining, durable stitching, and custom embroidery are unreal quality. My fur baby is the boss!”",
    author: "Cardi B & Fluffy",
    role: "Mom to Fluffy the Pomeranian · New York",
    avatar: "/reviews/cardib.svg",
    bgColor: "#A8DADC", // Soft Sky Blue (matching reference photo bottom-second)
  },
  {
    id: "nico",
    quote:
      "“Precision engineering, but made for our pets! The interactive Size Finder nailed Zeus's neck-to-girth ratio with zero guesswork. No slippage, zero chafing on long walks. German-approved attention to detail.”",
    author: "Nico Hülkenberg & Zeus",
    role: "F1 Driver & Dad to Zeus · Monaco",
    avatar: "/reviews/nico.svg",
    bgColor: "#E2CFF4", // Pastel Lavender (matching reference photo bottom-third)
  },
  {
    id: "billie",
    quote:
      "“I'm obsessed with their sustainable fabrics and zero-waste packaging. Shark normally shreds dog jumpers within hours, but Pawshion's ribbed knits are durable, soft, and sustainably crafted. Big dogs deserve cute style too!”",
    author: "Billie Eilish & Shark",
    role: "Rescued Pit Bull mom · Los Angeles",
    avatar: "/reviews/billie.svg",
    bgColor: "#FFC6D9", // Rosy Pink (matching reference photo bottom-fourth)
  },
  {
    id: "taylor",
    quote:
      "“Finding comfortable sweaters that cats actually tolerate without freezing or backing out was a miracle. Benjamin snuggles right into his Pawshion knit and purrs all evening. Enchanting craftsmanship down to every seam.”",
    author: "Taylor Swift & Benjamin",
    role: "Cat Mom to Benjamin Button · New York",
    avatar: "/reviews/taylor.svg",
    bgColor: "#FFE5B4", // Warm Honey Glow
  },
];

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article
      className={styles.card}
      style={{ backgroundColor: review.bgColor }}
      aria-label={`Review by ${review.author}`}
    >
      <p className={styles.quoteText}>{review.quote}</p>

      <div className={styles.authorRow}>
        <div className={styles.avatarWrapper}>
          <Image
            src={review.avatar}
            alt={review.author}
            width={52}
            height={52}
            className={styles.avatarImage}
            unoptimized
          />
        </div>

        <div className={styles.authorMeta}>
          <div className={styles.authorNameRow}>
            <span className={styles.authorName}>{review.author}</span>
            <span
              className={styles.verifiedBadge}
              title="Verified Celebrity Pet Parent"
              aria-label="Verified"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5l-4-4 1.41-1.41L11 13.67l6.59-6.59L19 8.5l-8 8z" />
              </svg>
            </span>
          </div>
          <span className={styles.authorRole}>{review.role}</span>
        </div>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  // Seamless loop by duplicating items
  const rowOneItems = [...ROW_ONE_REVIEWS, ...ROW_ONE_REVIEWS];
  const rowTwoItems = [...ROW_TWO_REVIEWS, ...ROW_TWO_REVIEWS];

  return (
    <section className={styles.section} aria-labelledby="reviews-heading">
      <div className={styles.headerContainer}>
        {/* Subtle playful brand paw / star accents */}
        <Image
          src="/blue paw.png"
          alt=""
          width={54}
          height={54}
          className={styles.decorPawLeft}
          aria-hidden="true"
        />
        <Image
          src="/green star.png"
          alt=""
          width={44}
          height={44}
          className={styles.decorStarRight}
          aria-hidden="true"
        />

        <h2 id="reviews-heading" className={styles.title}>
          What people are saying?
        </h2>
        <p className={styles.subtitle}>
          Don&apos;t just take our word for it—see what our customers have to say
          about their experience!
        </p>
      </div>

      <div className={styles.marqueeWrapper}>
        <div className={styles.fadeLeft} aria-hidden="true" />
        <div className={styles.fadeRight} aria-hidden="true" />

        {/* Row 1: Scrolling Left */}
        <div className={styles.rowContainer}>
          <div className={`${styles.rowTrack} ${styles.scrollLeft}`}>
            {rowOneItems.map((review, index) => (
              <ReviewCard
                key={`r1-${review.id}-${index}`}
                review={review}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right / Offset */}
        <div className={styles.rowContainer}>
          <div className={`${styles.rowTrack} ${styles.scrollRight}`}>
            {rowTwoItems.map((review, index) => (
              <ReviewCard
                key={`r2-${review.id}-${index}`}
                review={review}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

