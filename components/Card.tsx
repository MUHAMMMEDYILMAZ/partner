import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export type CardProps = {
  title: string;
  description: string;
  iconSrc: string;
  linkHref: string;
};

const Card: React.FC<CardProps> = ({
  title,
  description,
  iconSrc,
  linkHref
}) => {
  return (
    <div className="card">
      <div className="d-flex align-items-center justify-content-between">
        <Image src={iconSrc} alt="Icon" width={40} height={40} />

        <Link
          href={linkHref}
          className="d-flex align-items-center nav-link link-hover-move"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="m-0 cardTitle">{title}</p>
          <i className="bi bi-chevron-right icon-move" />
        </Link>
      </div>

      <div className="cardBody mt-3">
        <p className="cardText m-0">{description}</p>
      </div>
    </div>
  );
};

export default Card;
