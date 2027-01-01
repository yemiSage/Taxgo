"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Texture } from "@/components/ui/texture";
import { TickList } from "@/components/ui/tick-list";
import { onScroll, whenSeen } from "@/lib/motion";
import { products, type Product } from "@/lib/products";
import { replay, Scene, ScenePicture } from "./scene";

const FRAME = { width: 585, height: 493 };
const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(2)}%`;

/**
 * The apps, one after another. On a tall desktop window the pictures share one
 * pinned frame that never moves. Whichever text is closest to its middle is the
 * current one: it is dark while the others are faint, and its picture fades in
 * where the last one was, then acts out what the app does. Elsewhere each
 * picture plays as it scrolls into view.
 */
export function SuiteShowcase() {
  const list = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const articles = [...(list.current?.children ?? [])] as HTMLElement[];
    const stage = frame.current;
    if (!stage || articles.length < 2) return;

    const update = () => {
      const box = stage.getBoundingClientRect();
      // The frame is hidden on phones and in low windows.
      if (!box.height) return;
      const middle = box.top + box.height / 2;
      const distances = articles.map((article) => {
        const { top, height } = article.getBoundingClientRect();
        return Math.abs(top + height / 2 - middle);
      });
      setCurrent(distances.indexOf(Math.min(...distances)));
    };

    const stops = [
      onScroll(update),
      // Fetch every picture a little before the section arrives.
      whenSeen(stage, () => setNear(true), { rootMargin: "1200px" }),
      whenSeen(stage, () => setInView(true), { threshold: 0.5 }),
    ];

    return () => stops.forEach((stop) => stop());
  }, []);

  // Play the current picture from the start. The last one is left to finish
  // while it fades away.
  useLayoutEffect(() => {
    const picture = frame.current?.children[current] as HTMLElement | undefined;
    if (!picture || !near) return;
    picture.setAttribute("data-scene", inView ? "playing" : "waiting");
    if (inView) replay(picture);
  }, [current, near, inView]);

  return (
    <div className="relative mt-10 lg:mt-14">
      <div ref={list} className="space-y-14 lg:space-y-24 lg:tall:space-y-32">
        {products.map((product, index) => (
          <article
            key={product.slug}
            className="lg:grid lg:grid-cols-[minmax(0,1fr)_var(--stage-w)] lg:items-center lg:gap-12"
          >
            <div className="aspect-[350/320] lg:order-2 lg:aspect-auto lg:h-(--stage-h) lg:tall:opacity-0">
              <ProductPicture product={product} />
            </div>
            <div
              className={`mt-6 transition-opacity duration-150 lg:mt-0 ${
                index === current ? "" : "lg:tall:opacity-20 lg:tall:focus-within:opacity-100"
              }`}
            >
              <h3 className="font-display text-b1 font-semibold text-grey-8 lg:text-h5">{product.name}</h3>
              <p className="mt-3 max-w-120 text-b3 lg:text-b2">{product.description}</p>
              <TickList items={product.points} className="mt-5" />
              <ButtonLink href={product.href} className="mt-6 max-lg:w-full lg:mt-8">
                Try {product.name}
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>

      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-(--stage-w) lg:tall:block">
        <div
          ref={frame}
          className="sticky top-(--stage-top) isolate h-(--stage-h) overflow-hidden rounded-[20px] bg-grey-2"
        >
          {/* The new picture fades in on top; the last one goes once it is covered. */}
          {products.map((product, index) => (
            <div
              key={product.slug}
              className={`absolute inset-0 transition-opacity ${
                index === current ? "z-10 opacity-100 duration-300" : "opacity-0 delay-300 duration-0"
              }`}
            >
              <ProductPicture product={product} decorative inParts={near} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductPicture({
  product,
  decorative = false,
  inParts = false,
}: {
  product: Product;
  decorative?: boolean;
  /** Ready to move: see `Scene`. */
  inParts?: boolean;
}) {
  const [x, y, width, height] = product.art;
  const place = `absolute top-1/2 left-1/2 -translate-1/2 lg:translate-0 lg:top-(--y) lg:left-(--x) lg:w-(--w) ${
    product.slug === "invoicing" ? "w-[90.9%]" : "w-[93.1%]"
  }`;
  const style = {
    "--x": percent(x, FRAME.width),
    "--y": percent(y, FRAME.height),
    "--w": percent(width, FRAME.width),
  } as CSSProperties;

  return (
    <div style={style} className="relative isolate size-full overflow-hidden rounded-[20px] bg-grey-2">
      <Texture
        name={product.texture}
        sizes="(width >= 80rem) 585px, (width >= 64rem) 51vw, 92vw"
        loading={inParts ? "eager" : "lazy"}
      />
      {!decorative ? (
        <ScenePicture name={product.slug} alt={product.alt} width={width} height={height} className={place} />
      ) : inParts ? (
        <Scene name={product.slug} className={place} />
      ) : (
        <Image
          src={`/images/products/${product.slug}.svg`}
          alt=""
          width={width}
          height={height}
          className={place}
        />
      )}
    </div>
  );
}
