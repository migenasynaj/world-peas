import * as React from "react";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { graphql, useStaticQuery } from "gatsby";



export default function ImageSection() {

  const data = useStaticQuery(graphql`
    query {
      spinak: file(relativePath: { eq: "jonathan-kemper-1HHrdIoLFpU-unsplash 1.png" }) {
        childImageSharp {
          gatsbyImageData(layout: CONSTRAINED, width: 504, height: 693)
        }
      }
      bread: file(relativePath: { eq: "Stocksy_txp226f62b2aNe300_Medium_4582193 1.png" }) {
        childImageSharp {
          gatsbyImageData(layout: CONSTRAINED, width: 780, height: 480)
        }
      }
    }
  `);

  const spinakImage = getImage(data.spinak);
  const breadImage = getImage(data.bread);

  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-[96px] py-16">

<div className="flex flex-col lg:flex-row gap-12 items-start">

  {/* LEFT IMAGE */}
  <div className="w-full lg:w-[504px] h-[693px] flex-shrink-0">
    <GatsbyImage
      image={spinakImage}
      alt="greens"
      className="w-full h-full"
      imgClassName="w-full h-full object-cover"
    />
  </div>

  {/* RIGHT IMAGE */}
  <div className="w-full lg:w-[780px] h-[480px] transform lg:translate-y-[105px]">
    <GatsbyImage
      image={breadImage}
      alt="bread"
      className="w-full h-full"
      imgClassName="w-full h-full object-cover"
    />
  </div>

</div>

    </section>
  );
}