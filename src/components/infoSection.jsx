import * as React from "react";


export default function InfoSection() {
    return (
      <section className="max-w-[1400px] mx-auto px-6 lg:px-[96px] py-24">
  
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
  
          {/* LEFT LABEL */}
          <div className="w-full lg:w-[181px] flex-shrink-0">
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.1em] text-black">
              WHAT WE BELIEVE
            </h3>
          </div>
  
          {/* RIGHT CONTENT */}
          <div className="w-full max-w-[720px] space-y-6 text-[14px] leading-[1.6] text-gray-700">
  
            <p>
              We believe in produce. Tasty produce. Produce like:
            </p>
  
            <p>
              Apples. Oranges. Limes. Lemons. Guavas. Carrots. Cucumbers.
              Jicamas. Cauliflowers. Brussels sprouts. Shallots. Japanese
              eggplants. Asparagus. Artichokes—Jerusalem artichokes, too.
              Radishes. Broccoli. Baby broccoli. Broccolini. Bok choy.
              Scallions. Ginger. Cherries. Raspberries. Cilantro. Parsley. Dill.
            </p>
  
            <p className="font-semibold">
              What are we forgetting?
            </p>
  
            <p>
              Oh! Onions. Yams. Avocados. Lettuce. Arugula (to some, “rocket”).
              Persian cucumbers, in addition to aforementioned “normal”
              cucumbers. Artichokes. Zucchinis. Pumpkins. Squash. Sweet
              potatoes and potato-potatoes. Jackfruit. Monk fruit. Sorrel.
              Pineapple. Mango. Blueberries. Tomatoes. Beets. Chives. Corn.
              Endive. Escarole.
            </p>
  
          </div>
  
        </div>
  
      </section>
    );
  }