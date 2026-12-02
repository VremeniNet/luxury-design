import { CreditCard, FileCheck, Ruler, ShieldCheck } from 'lucide-react';
import './Advantages.scss';

const advantages = [
  { icon: Ruler, title: 'Бесплатный замер', description: 'В черте Оренбурга' },
  { icon: FileCheck, title: 'Смета и договор', description: 'Для физических и юридических лиц' },
  { icon: CreditCard, title: 'Удобная оплата', description: 'Наличные, карты, терминал, по счёту, банковская рассрочка и Долями' },
  { icon: ShieldCheck, title: 'Гарантия', description: 'На материалы и выполненные работы' },
];

export default function Advantages() {
  return (
    <section className="advantages" id="advantages" aria-label="Преимущества Luxury Design">
      <div className="advantages__inner container">
        {advantages.map(({ icon: Icon, title, description }) => (
          <div className="advantages__item" key={title}>
            <Icon size={28} strokeWidth={1.4} aria-hidden="true" />
            <div><h2>{title}</h2><p>{description}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
