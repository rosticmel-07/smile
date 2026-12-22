import Link from 'next/link';
import { PageTop } from './ui/Blocks';
export default function NotFound() {
  return <PageTop title="Такої сторінки немає" lead="Можливо, адреса змінилася. Послуги й лікарів легко знайти з головної."><Link className="link" href="/">На головну</Link></PageTop>;
}
