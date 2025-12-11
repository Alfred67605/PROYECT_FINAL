import React from 'react';
type Props = { text: string };
export default function SectionTitle({ text }: Props) {
  return <h2 className="section-title">{text}</h2>;
}