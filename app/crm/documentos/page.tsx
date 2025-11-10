"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Upload, Download, Eye, Trash2, CheckCircle2 } from "lucide-react"

const documents = [
  {
    id: 1,
    name: "Contrato de Venda - Maria Silva.pdf",
    type: "Contrato",
    lead: "Maria Silva",
    property: "Bella Verona Residencial",
    date: "10/01/2025",
    status: "Assinado",
    size: "2.5 MB",
  },
  {
    id: 2,
    name: "Proposta Comercial - Carlos Oliveira.pdf",
    type: "Proposta",
    lead: "Carlos Oliveira",
    property: "Vista Parque Residencial",
    date: "09/01/2025",
    status: "Pendente",
    size: "1.8 MB",
  },
  {
    id: 3,
    name: "Documentos Pessoais - Ana Santos.zip",
    type: "Documentos",
    lead: "Ana Santos",
    property: "Maxim Home Club",
    date: "09/01/2025",
    status: "Recebido",
    size: "5.2 MB",
  },
  {
    id: 4,
    name: "Memorial Descritivo - Bella Verona.pdf",
    type: "Técnico",
    lead: "-",
    property: "Bella Verona Residencial",
    date: "08/01/2025",
    status: "Aprovado",
    size: "12.4 MB",
  },
]

export default function DocumentosPage() {
  const getStatusColor = (status: string) => {
    const colors = {
      Assinado: "bg-green-100 text-green-700",
      Pendente: "bg-yellow-100 text-yellow-700",
      Recebido: "bg-blue-100 text-blue-700",
      Aprovado: "bg-purple-100 text-purple-700",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-700"
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Envio e Gestão de Documentos</h1>
          <p className="text-gray-500 mt-1">Gerencie contratos, propostas e documentação</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700">
          <Upload className="w-4 h-4 mr-2" />
          Upload Documento
        </Button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-2xl font-bold">Assinatura Digital</h3>
            <p className="text-green-100 text-sm mt-2">Contratos válidos juridicamente</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold">Armazenamento seguro</h3>
            <p className="text-blue-100 text-sm mt-2">Criptografia e backup automático</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold">Rastreamento</h3>
            <p className="text-purple-100 text-sm mt-2">Visualização e status em tempo real</p>
          </CardContent>
        </Card>
      </div>

      {/* Documents Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Documento
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lead
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Empreendimento
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{doc.name}</div>
                          <div className="text-sm text-gray-500">{doc.size}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant="outline">{doc.type}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{doc.lead}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{doc.property}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{doc.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={getStatusColor(doc.status)}>
                        {doc.status === "Assinado" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {doc.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="hover:bg-blue-50">
                          <Eye className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="hover:bg-green-50">
                          <Download className="w-4 h-4 text-green-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="hover:bg-red-50">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Upload Zone */}
      <Card className="border-2 border-dashed border-gray-300 hover:border-red-400 transition-colors">
        <CardContent className="p-12 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Arraste arquivos para fazer upload</h3>
          <p className="text-gray-500 mb-4">ou clique para selecionar do seu computador</p>
          <Button variant="outline">Selecionar Arquivos</Button>
        </CardContent>
      </Card>
    </div>
  )
}
