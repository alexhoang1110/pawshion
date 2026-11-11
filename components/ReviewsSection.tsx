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

// Illustrative sample reviews: fictional customers, used until real
// post-purchase reviews are collected. Keep them limited to products and
// services the store actually offers.
const ROW_ONE_REVIEWS: ReviewItem[] = [
  {
    id: "mai",
    quote:
      "“Mochi is a long-backed Dachshund, so I always guessed sizes wrong. Measuring her chest with the Size Finder pointed us to size M, and the Honey Bear Overalls fit on the first try.”",
    author: "Mai & Mochi",
    role: "Dachshund parent · Ho Chi Minh City",
    avatar: "/reviews/avatar-1.svg",
    bgColor: "rgb(252 202 89 / 45%)",
  },
  {
    id: "an",
    quote:
      "“The Blue Picnic Bandana is light and easy to tie. I liked that the product page explains the fabric care and reminds you it's for supervised wear.”",
    author: "An & Bơ",
    role: "Poodle parent · Hanoi",
    avatar: "/reviews/avatar-2.svg",
    bgColor: "rgb(153 183 243 / 40%)",
  },
  {
    id: "quan",
    quote:
      "“The first hoodie was a little snug, so I used the 7-day size exchange. The courier swapped it at my door and the first exchange had no shipping fee.”",
    author: "Quân & Lucky",
    role: "Pomeranian parent · Hanoi",
    avatar: "/reviews/avatar-3.svg",
    bgColor: "rgb(0 200 150 / 25%)",
  },
  {
    id: "thu",
    quote:
      "“The Starry Night Cape is short enough that Kem can still walk around freely. It made our family Christmas photo so much cuter.”",
    author: "Thư & Kem",
    role: "Chihuahua parent · Ho Chi Minh City",
    avatar: "/reviews/avatar-4.svg",
    bgColor: "#fffbef",
  },
];

const ROW_TWO_REVIEWS: ReviewItem[] = [
  {
    id: "linh",
    quote:
      "“Cáo is a picky British Shorthair, but the Colorpop Hoodie has a relaxed chest, so he tolerates it for photos. Paying by COD made my first order feel safe.”",
    author: "Linh & Cáo",
    role: "Cat parent · Hanoi",
    avatar: "/reviews/avatar-5.svg",
    bgColor: "rgb(153 183 243 / 40%)",
  },
  {
    id: "huy",
    quote:
      "“I liked choosing a breed in the Size Finder and seeing only items that suit Bông. The fit notes for thick-coated dogs were really helpful.”",
    author: "Huy & Bông",
    role: "Pomeranian parent · Can Tho",
    avatar: "/reviews/avatar-6.svg",
    bgColor: "rgb(252 202 89 / 45%)",
  },
  {
    id: "ngoc",
    quote:
      "“The Mistletoe Bow Tie is small and adjustable, perfect for our holiday photos. Nhím wears it for a few minutes, then we take it off.”",
    author: "Ngọc & Nhím",
    role: "Ragdoll parent · Hai Phong",
    avatar: "/reviews/avatar-7.svg",
    bgColor: "#fffbef",
  },
  {
    id: "vy",
    quote:
      "“Our bunny Mây wears the Meadow Bloom dress for short, supervised photo sessions. I appreciated the clear advice to keep the chest and hind legs free.”",
    author: "Vy & Mây",
    role: "Rabbit parent · Ho Chi Minh City",
    avatar: "/reviews/avatar-8.svg",
    bgColor: "rgb(0 200 150 / 25%)",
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
          What pet parents could say
        </h2>
        <p className={styles.subtitle}>
          Sample reviews from fictional customers, showing how feedback will
          appear here. Real customer reviews are coming soon.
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

