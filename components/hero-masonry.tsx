"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CalendarCheck } from "lucide-react";
import { gsap } from "gsap";

type MasonryItem = {
  id: string;
  title: string;
  eyebrow?: string;
  image?: string;
  height: number;
  tone?: "warm" | "light" | "blue";
};

const mediaQueries = ["(min-width: 1024px)", "(min-width: 640px)"];
const mediaValues = [3, 2];
const masonryGap = 12;
const masonryMaxHeight = 900;
const minimumCardHeight = 96;

const masonryItems: MasonryItem[] = [
  {
    id: "avaliacao",
    title: "Avaliação humanizada",
    eyebrow: "primeiro contato",
    image: "/images/hero1.png",
    height: 1400,
    tone: "warm",
  },
  {
    id: "planejamento",
    title: "Planejamento claro",
    eyebrow: "tecnologia e precisão",
    image: "/images/hero2.png",
    height: 600,
    tone: "light",
  },
  {
    id: "conforto",
    title: "Conforto em cada visita",
    eyebrow: "nossa clínica",
    image: "/images/clinic/clinic.png",
    height: 400,
    tone: "light",
  },
  {
    id: "previsibilidade",
    title: "Atendimento humano com tecnologia e previsibilidade.",
    eyebrow: "avaliação guiada",
    height: 600,
    tone: "blue",
  },
  {
    id: "clareamento",
    title: "Estética natural",
    eyebrow: "sorrisos reais",
    image: "/images/sorriso_natural.jpg",
    height: 500,
    tone: "warm",
  },
  {
    id: "transformacoes",
    title: "+2.500 sorrisos transformados",
    eyebrow: "confiança",
    image: "/images/sorrisos_transformados.jpg",
    height: 400,
    tone: "light",
  },
];

function useMedia(
  queries: string[],
  values: number[],
  defaultValue: number,
) {
  const getValue = useCallback(() => {
    if (typeof window === "undefined") return defaultValue;
    const index = queries.findIndex((query) => matchMedia(query).matches);
    return values[index] ?? defaultValue;
  }, [defaultValue, queries, values]);

  const [value, setValue] = useState(getValue);

  useEffect(() => {
    const handler = () => setValue(getValue());
    const lists = queries.map((query) => matchMedia(query));

    lists.forEach((list) => list.addEventListener("change", handler));
    return () => {
      lists.forEach((list) => list.removeEventListener("change", handler));
    };
  }, [getValue, queries]);

  return value;
}

function useMeasure() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, size] as const;
}

export function HeroMasonry() {
  const columns = useMedia(mediaQueries, mediaValues, 1);
  const [containerRef, { width }] = useMeasure();
  const hasMounted = useRef(false);

  const grid = useMemo(() => {
    if (!width) return { items: [], height: 0 };

    const maxColumnHeight = columns === 1 ? Number.POSITIVE_INFINITY : masonryMaxHeight;
    const columnHeights = new Array(columns).fill(0);
    const columnItems = Array.from(
      { length: columns },
      () =>
        [] as Array<
          MasonryItem & {
            column: number;
            width: number;
            height: number;
          }
        >,
    );
    const columnWidth = width / columns;

    masonryItems.forEach((item) => {
      const column = columnHeights.indexOf(Math.min(...columnHeights));
      const height = Math.round(item.height * (columns === 1 ? 0.72 : 0.55));

      columnHeights[column] += height + masonryGap;
      columnItems[column].push({
        ...item,
        column,
        width: columnWidth,
        height,
      });
    });

    const columnTargets = columnItems.map((itemsInColumn) => {
      const gapHeight = masonryGap * Math.max(0, itemsInColumn.length - 1);
      const contentHeight = itemsInColumn.reduce((total, item) => total + item.height, 0);

      return contentHeight + gapHeight;
    });
    const targetColumnHeight =
      columns === 1
        ? Number.POSITIVE_INFINITY
        : Math.min(maxColumnHeight, ...columnTargets);

    const items = columnItems.flatMap((itemsInColumn, column) => {
      const gapHeight = masonryGap * Math.max(0, itemsInColumn.length - 1);
      const contentHeight = itemsInColumn.reduce((total, item) => total + item.height, 0);
      const scale =
        contentHeight + gapHeight > targetColumnHeight
          ? (targetColumnHeight - gapHeight) / contentHeight
          : 1;

      let y = 0;

      return itemsInColumn.map((item) => {
        const height = Math.max(minimumCardHeight, Math.floor(item.height * scale));
        const positionedItem = {
          ...item,
          x: columnWidth * column,
          y,
          height,
        };

        y += height + masonryGap;
        return positionedItem;
      });
    });

    return {
      items,
      height: Math.min(
        Math.max(...items.map((item) => item.y + item.height)),
        maxColumnHeight,
      ),
    };
  }, [columns, width]);

  useLayoutEffect(() => {
    if (!grid.items.length) return;

    grid.items.forEach((item, index) => {
      const selector = `[data-masonry-key="${item.id}"]`;
      const target = {
        x: item.x,
        y: item.y,
        width: item.width,
        height: item.height,
      };

      if (!hasMounted.current) {
        gsap.fromTo(
          selector,
          {
            ...target,
            opacity: 0,
            y: item.y + 72,
            filter: "blur(10px)",
          },
          {
            ...target,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.82,
            ease: "power3.out",
            delay: index * 0.055,
          },
        );
        return;
      }

      gsap.to(selector, {
        ...target,
        duration: 0.58,
        ease: "power3.out",
        overwrite: "auto",
      });
    });

    hasMounted.current = true;
  }, [grid]);

  return (
    <div
      aria-label="Galeria visual da clínica"
      className="relative ml-0 w-full max-w-[800px]"
      ref={containerRef}
      style={{ height: grid.height || masonryMaxHeight }}
    >
      {grid.items.map((item) => (
        <button
          aria-label={item.title}
          className="group absolute left-0 top-0 cursor-pointer p-1.5 text-left will-change-transform"
          data-masonry-key={item.id}
          key={item.id}
          onMouseEnter={(event) => {
            gsap.to(event.currentTarget, {
              scale: 0.97,
              duration: 0.3,
              ease: "power2.out",
            });
          }}
          onMouseLeave={(event) => {
            gsap.to(event.currentTarget, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out",
            });
          }}
          type="button"
        >
          <span
            className="relative block size-full overflow-hidden rounded-lg bg-[#F4EEE6] shadow-[0_18px_48px_-16px_rgba(29,29,29,0.24)]"
            data-tone={item.tone}
          >
            {item.image ? (
              <span
                className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-[1.05]"
                style={{ backgroundImage: `url(${item.image})` }}
              />
            ) : null}

            {item.tone === "blue" ? (
              <span className="absolute inset-0 bg-[#2F73D9]">
                <span className="absolute -right-12 -top-10 size-34 rounded-full border-[18px] border-white/90" />
                <span className="absolute -bottom-16 -right-8 size-36 rounded-full border-[16px] border-white/18" />
              </span>
            ) : (
              <span className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,transparent,rgba(29,29,29,0.46))]" />
            )}

            <span className="absolute inset-x-4 bottom-4 z-1">
              <span className="mb-2 flex w-max max-w-full items-center gap-1.5 rounded-full bg-white/18 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                {item.tone === "blue" ? (
                  <CalendarCheck aria-hidden="true" size={14} />
                ) : null}
                {item.eyebrow}
              </span>
              <span className="block max-w-55 text-base font-bold leading-5 text-white md:text-lg">
                {item.title}
              </span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
