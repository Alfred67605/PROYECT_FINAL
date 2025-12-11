type Props = { children: React.ReactNode };
export default function ResponsiveGrid({ children }: Props) {
  return <div className="grid">{children}</div>;
}