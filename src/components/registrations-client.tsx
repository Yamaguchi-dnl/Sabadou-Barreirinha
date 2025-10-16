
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { Registration } from "@/lib/types";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Download, Search, ListFilter, UserCheck, UserX, Users } from "lucide-react";
import { CSVLink } from "react-csv";
import { useFirestore } from "@/firebase/provider";
import { collection, onSnapshot, query, orderBy, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { Skeleton } from "./ui/skeleton";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const StatCard = ({ title, value, icon: Icon, isLoading }: { title: string, value: number | string, icon: React.ElementType, isLoading?: boolean }) => (
    <Card className="flex-1 p-6">
        <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <Icon className="h-5 w-5 text-primary" />
        </div>
        {isLoading ? (
          <Skeleton className="h-8 w-1/2 mt-2" />
        ) : (
          <p className="mt-2 text-3xl font-bold">{value}</p>
        )}
    </Card>
);

type RegistrationsClientProps = {
  initialData: Registration[];
};

export function RegistrationsClient({ initialData }: RegistrationsClientProps) {
  const { toast } = useToast();
  const [registrations, setRegistrations] = React.useState<Registration[]>(initialData);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filter, setFilter] = React.useState<"all" | "paid" | "pending" | "partial">("all");
  const [isClient, setIsClient] = React.useState(false);
  const firestore = useFirestore();

  React.useEffect(() => {
    setIsClient(true);
    if (!firestore) {
        setLoading(false);
        return;
    };

    setLoading(true);
    const registrationsCollection = collection(firestore, "registrations");
    const q = query(registrationsCollection, orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const regs = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name,
          cpf: data.cpf,
          age: data.age,
          email: data.email,
          phone: data.phone,
          paymentMethod: data.paymentMethod,
          paymentP1: data.paymentP1,
          paymentP2: data.paymentP2,
          observations: data.observations,
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : new Date().toISOString(),
        } as Registration;
      });
      setRegistrations(regs);
      setLoading(false);
    }, async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: registrationsCollection.path,
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);

        console.error("Error fetching registrations: ", serverError);
        toast({
            variant: "destructive",
            title: "Erro ao buscar inscrições",
            description: "Não foi possível carregar os dados em tempo real. Verifique suas permissões ou a conexão.",
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, toast]);


  const handlePaymentChange = async (id: string, p1: boolean, p2: boolean) => {
    if (!firestore) {
        toast({ variant: "destructive", title: "Erro", description: "Serviço de banco de dados não disponível." });
        return;
    }
    const originalState = registrations.find(reg => reg.id === id);
    if (!originalState) return;

    // Optimistic update
    setRegistrations(prev =>
      prev.map(reg => (reg.id === id ? { ...reg, paymentP1: p1, paymentP2: p2 } : reg))
    );
    
    const registrationRef = doc(firestore, 'registrations', id);
    const updatedData = {
        paymentP1: p1,
        paymentP2: p2,
        updatedAt: serverTimestamp(),
    };

    updateDoc(registrationRef, updatedData)
        .then(() => {
            toast({
                title: "Status atualizado!",
                description: `A inscrição de ${originalState.name} foi atualizada.`,
            });
        })
        .catch(async (serverError) => {
            // Revert on failure
            setRegistrations(prev =>
                prev.map(reg => (reg.id === id ? originalState : reg))
            );
            
            const permissionError = new FirestorePermissionError({
                path: registrationRef.path,
                operation: 'update',
                requestResourceData: updatedData,
            });
            errorEmitter.emit('permission-error', permissionError);

            toast({
                variant: "destructive",
                title: "Erro ao atualizar",
                description: "Ocorreu um erro no servidor.",
            });
        });
  };
  
  const getPaymentStatus = (reg: Registration) => {
    if (reg.paymentMethod === 'À vista') {
        return reg.paymentP1 ? 'paid' : 'pending';
    }
    if (reg.paymentP1 && reg.paymentP2) return 'paid';
    if (reg.paymentP1 || reg.paymentP2) return 'partial';
    return 'pending';
  }

  const filteredRegistrations = registrations.filter(reg => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
        reg.name.toLowerCase().includes(searchLower) ||
        reg.email.toLowerCase().includes(searchLower) ||
        reg.cpf.includes(searchLower);

    if (!matchesSearch) return false;

    const status = getPaymentStatus(reg);
    if (filter === 'all') return true;
    if (filter === 'paid' && status === 'paid') return true;
    if (filter === 'pending' && status === 'pending') return true;
    if (filter === 'partial' && status === 'partial') return true;

    return false;
  });

  const totalRegistrations = registrations.length;
  const paidRegistrations = registrations.filter(r => getPaymentStatus(r) === 'paid').length;
  const pendingRegistrations = totalRegistrations - paidRegistrations;
  
  const csvData = filteredRegistrations.map(r => ({
    Nome: r.name,
    CPF: r.cpf,
    Idade: r.age,
    Email: r.email,
    Telefone: r.phone,
    "Forma Pag.": r.paymentMethod,
    "Status Pag.": { 'paid': 'Confirmado', 'pending': 'Pendente', 'partial': 'Parcial' }[getPaymentStatus(r)],
    "Data Inscrição": format(new Date(r.createdAt), "dd/MM/yyyy HH:mm", { locale: ptBR }),
    Observações: r.observations,
  }));

  const csvHeaders = [
    { label: "Nome", key: "Nome" },
    { label: "CPF", key: "CPF" },
    { label: "Idade", key: "Idade" },
    { label: "Email", key: "Email" },
    { label: "Telefone", key: "Telefone" },
    { label: "Forma Pag.", key: "Forma Pag." },
    { label: "Status Pag.", key: "Status Pag." },
    { label: "Data Inscrição", key: "Data Inscrição" },
    { label: "Observações", key: "Observações" },
  ];

  return (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Total de Inscritos" value={loading ? '...' : totalRegistrations} icon={Users} isLoading={loading} />
            <StatCard title="Pagamentos Confirmados" value={loading ? '...' : paidRegistrations} icon={UserCheck} isLoading={loading} />
            <StatCard title="Pagamentos Pendentes" value={loading ? '...' : pendingRegistrations} icon={UserX} isLoading={loading} />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Buscar por nome, email, CPF..."
                    className="pl-10 w-full"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full md:w-auto">
                            <ListFilter className="mr-2 h-4 w-4" />
                             { {all: 'Todos Pagamentos', paid: 'Pagos', pending: 'Pendentes', partial: 'Parcial'}[filter] }
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuCheckboxItem checked={filter === 'all'} onCheckedChange={() => setFilter('all')}>Todos</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem checked={filter === 'paid'} onCheckedChange={() => setFilter('paid')}>Pagos</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem checked={filter === 'pending'} onCheckedChange={() => setFilter('pending')}>Pendentes</DropdownMenuCheckboxItem>
                         <DropdownMenuCheckboxItem checked={filter === 'partial'} onCheckedChange={() => setFilter('partial')}>Parcial</DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                 {isClient &&
                    <Button variant="outline" asChild>
                        <CSVLink data={csvData} headers={csvHeaders} filename={"inscricoes-sabadou.csv"} className="flex items-center w-full md:w-auto justify-center">
                            <Download className="mr-2 h-4 w-4" />
                            Exportar
                        </CSVLink>
                    </Button>
                 }
            </div>
        </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px] text-primary font-bold">Pagamento</TableHead>
              <TableHead className="text-primary font-bold">Nome</TableHead>
              <TableHead className="text-primary font-bold hidden md:table-cell">CPF</TableHead>
              <TableHead className="text-primary font-bold hidden lg:table-cell">Contato</TableHead>
              <TableHead className="text-primary font-bold hidden sm:table-cell">Forma Pag.</TableHead>
              <TableHead className="text-primary font-bold hidden md:table-cell">Idade</TableHead>
              <TableHead className="text-primary font-bold hidden lg:table-cell">Data</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                        <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-32" /></TableCell>
                        <TableCell className="hidden md:table-cell"><Skeleton className="h-6 w-28" /></TableCell>
                        <TableCell className="hidden lg:table-cell"><Skeleton className="h-6 w-40" /></TableCell>
                        <TableCell className="hidden sm:table-cell"><Skeleton className="h-6 w-24" /></TableCell>
                        <TableCell className="hidden md:table-cell"><Skeleton className="h-6 w-10" /></TableCell>
                        <TableCell className="hidden lg:table-cell"><Skeleton className="h-6 w-16" /></TableCell>
                    </TableRow>
                ))
            ) : filteredRegistrations.length > 0 ? (
              filteredRegistrations.map((registration) => (
                <TableRow key={registration.id}>
                  <TableCell>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                          <Checkbox 
                              id={`p1-${registration.id}`}
                              checked={registration.paymentP1}
                              onCheckedChange={(checked) => handlePaymentChange(registration.id, !!checked, registration.paymentP2)}
                          />
                          <label htmlFor={`p1-${registration.id}`} className="text-sm font-medium">P1</label>
                      </div>
                      {registration.paymentMethod === 'Parcelado 2x' && (
                          <div className="flex items-center space-x-2">
                              <Checkbox 
                                  id={`p2-${registration.id}`}
                                  checked={registration.paymentP2}
                                  onCheckedChange={(checked) => handlePaymentChange(registration.id, registration.paymentP1, !!checked)}
                              />
                              <label htmlFor={`p2-${registration.id}`} className="text-sm font-medium">P2</label>
                          </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{registration.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{registration.cpf}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                      <div className="flex flex-col">
                          <span>{registration.email}</span>
                          <span className="text-muted-foreground">{registration.phone}</span>
                      </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{registration.paymentMethod}</TableCell>
                  <TableCell className="hidden md:table-cell">{registration.age}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {format(new Date(registration.createdAt), "dd/MM/yy", { locale: ptBR })}
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground p-8">
                        Nenhuma inscrição encontrada para os filtros aplicados.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
