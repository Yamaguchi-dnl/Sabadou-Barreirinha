"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { updatePaymentStatus } from "@/app/actions";
import type { Registration } from "@/lib/types";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface RegistrationsClientProps {
  initialData: Registration[];
}

export function RegistrationsClient({ initialData }: RegistrationsClientProps) {
  const { toast } = useToast();
  const [registrations, setRegistrations] = React.useState(initialData);

  const handleStatusChange = async (id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    
    // Optimistic update
    setRegistrations(prev =>
      prev.map(reg => (reg.id === id ? { ...reg, paymentStatus: newStatus } : reg))
    );

    const result = await updatePaymentStatus(id, newStatus);

    if (!result.success) {
      // Revert on failure
      setRegistrations(prev =>
        prev.map(reg => (reg.id === id ? { ...reg, paymentStatus: currentStatus } : reg))
      );
      toast({
        variant: "destructive",
        title: "Erro ao atualizar",
        description: result.message,
      });
    } else {
        toast({
            title: "Status atualizado!",
            description: `A inscrição de ${registrations.find(r => r.id === id)?.name} foi atualizada.`,
        });
    }
  };

  const getPaymentStatusVariant = (status: boolean) => {
    return status ? "default" : "secondary";
  };
  
  const totalRegistrations = registrations.length;
  const paidRegistrations = registrations.filter(r => r.paymentStatus).length;
  const pendingRegistrations = totalRegistrations - paidRegistrations;

  return (
    <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
            <Badge variant="outline">Total: {totalRegistrations}</Badge>
            <Badge variant="default">Pagos: {paidRegistrations}</Badge>
            <Badge variant="secondary">Pendentes: {pendingRegistrations}</Badge>
        </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead className="hidden md:table-cell">E-mail</TableHead>
              <TableHead className="hidden lg:table-cell">Telefone</TableHead>
              <TableHead className="hidden sm:table-cell">Forma Pagto.</TableHead>
              <TableHead className="hidden lg:table-cell">Data Inscrição</TableHead>
              <TableHead>Pagamento</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registrations.map((registration) => (
              <TableRow key={registration.id}>
                <TableCell className="font-medium">{registration.name}</TableCell>
                <TableCell className="hidden md:table-cell">{registration.email}</TableCell>
                <TableCell className="hidden lg:table-cell">{registration.phone}</TableCell>
                <TableCell className="hidden sm:table-cell">{registration.paymentMethod}</TableCell>
                <TableCell className="hidden lg:table-cell">
                   {format(new Date(registration.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id={`payment-status-${registration.id}`}
                      checked={registration.paymentStatus}
                      onCheckedChange={() => handleStatusChange(registration.id, registration.paymentStatus)}
                      aria-label="Status do pagamento"
                    />
                     <Badge variant={getPaymentStatusVariant(registration.paymentStatus)}>
                        {registration.paymentStatus ? "Pago" : "Pendente"}
                    </Badge>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {registrations.length === 0 && (
        <div className="text-center text-muted-foreground py-8">
            Nenhuma inscrição encontrada.
        </div>
      )}
    </div>
  );
}
