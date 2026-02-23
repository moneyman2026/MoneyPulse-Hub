import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap, ShieldCheck } from 'lucide-react';

const benefits = [
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Curadoria de Especialistas',
    description: 'Nossa equipe seleciona apenas as melhores ofertas e produtos de alta qualidade.',
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Atualizações Diárias',
    description: 'Novos deals e produtos são adicionados todos os dias para você não perder nada.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Links Confiáveis',
    description: 'Compre com segurança através de links diretos para lojas oficiais e parceiros confiáveis.',
  },
];

export function WhyUs() {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">Por que comprar aqui?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center">
              <CardHeader className="items-center">
                {benefit.icon}
                <CardTitle className="pt-2">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
