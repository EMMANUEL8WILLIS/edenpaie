
import { Signature } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card"; // Add this import
import { CompanySettings, Payslip, RubriqueCategorie, Billetage, Cumul } from "../types";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Separator } from "@/components/ui/separator";

interface PayslipScreenViewProps {
  payslip: Payslip;
  companySettings: CompanySettings;
}

export function PayslipScreenView({ payslip, companySettings }: PayslipScreenViewProps) {
  // Organisation des rubriques par section
  const salairesEtPrimes = payslip.rubriques.filter(r =>
    ["salaire_base", "prime", "avantage"].includes(r.categorie)
  );

  const brut = payslip.rubriques.find(r => r.categorie === "brut");

  const cotisations = payslip.rubriques.filter(r =>
    r.categorie === "cotisation"
  );

  const netImposable = payslip.rubriques.find(r => r.categorie === "net_imposable");

  const impots = payslip.rubriques.filter(r =>
    r.categorie === "impot"
  );

  // Détermine si nous devons afficher des informations supplémentaires
  const isDetailedBulletin = payslip.typeBulletin === "DETAILLE";
  const isCompleteBulletin = payslip.typeBulletin === "COMPLET";

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-payroll-blue">
            Bulletin de paie - {payslip.periode}
          </h2>
          <p className="text-gray-500">{payslip.dateDebut} au {payslip.dateFin}</p>
        </div>
        <div className="text-right">
          {companySettings.logo ? (
            <img
              src={companySettings.logo}
              alt={companySettings.name}
              className="h-16 object-contain"
            />
          ) : (
            <div className="h-16 w-32 bg-gray-100 flex items-center justify-center text-gray-400 rounded">
              Logo
            </div>
          )}
          <h3 className="font-medium mt-2">{companySettings.name}</h3>
          <p className="text-sm text-gray-500">{companySettings.address}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
        <div>
          <h3 className="font-medium mb-2">Informations employé</h3>
          <p><span className="font-semibold">Nom:</span> {payslip.employeNom} {payslip.employePrenom}</p>
          <p><span className="font-semibold">Matricule:</span> {payslip.employeMatricule}</p>
          <p><span className="font-semibold">Fonction:</span> {payslip.employeFonction}</p>
          <p><span className="font-semibold">Département:</span> {payslip.employeDepartement}</p>
          {(isDetailedBulletin || isCompleteBulletin) && (
            <>
              {payslip.employeDateEmbauche && (
                <p><span className="font-semibold">Date d'embauche:</span> {format(new Date(payslip.employeDateEmbauche), 'dd/MM/yyyy')}</p>
              )}
              {payslip.employeAnciennete && (
                <p><span className="font-semibold">Ancienneté:</span> {payslip.employeAnciennete}</p>
              )}
              {payslip.employeTypeContrat && (
                <p><span className="font-semibold">Type de contrat:</span> {payslip.employeTypeContrat}</p>
              )}
            </>
          )}
        </div>
        <div>
          <h3 className="font-medium mb-2">Informations paie</h3>
          <p><span className="font-semibold">Période:</span> {payslip.periode}</p>
          <p><span className="font-semibold">Date de paiement:</span> {format(new Date(payslip.datePaiement), 'dd/MM/yyyy')}</p>
          <p><span className="font-semibold">Jours travaillés:</span> 22</p>
          <p><span className="font-semibold">Heures travaillées:</span> 176</p>
          {(isDetailedBulletin || isCompleteBulletin) && (
            <>
              {payslip.employeNbEnfants !== undefined && (
                <p><span className="font-semibold">Nombre d'enfants:</span> {payslip.employeNbEnfants}</p>
              )}
              {payslip.employePartsFiscales !== undefined && (
                <p><span className="font-semibold">Parts fiscales:</span> {payslip.employePartsFiscales}</p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="relative">
        <h3 className="font-medium mb-2">Détails de la paie</h3>
        <div className="relative">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Libellé</TableHead>
                <TableHead className="text-right">Base</TableHead>
                <TableHead className="text-right">Taux</TableHead>
                <TableHead className="text-right">Montant (F CFA)</TableHead>
                {(isDetailedBulletin || isCompleteBulletin) && (
                  <TableHead className="text-right">Part patronale</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Section 1: Salaires et primes */}
              {salairesEtPrimes.map((rubrique, index) => (
                <TableRow key={`gain-${index}`}>
                  <TableCell className="font-mono">{rubrique.code}</TableCell>
                  <TableCell>{rubrique.libelle}</TableCell>
                  <TableCell className="text-right">
                    {rubrique.base ? rubrique.base.toLocaleString('fr-FR') : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {rubrique.taux ? `${rubrique.taux}%` : '-'}
                  </TableCell>
                  <TableCell className="text-right text-green-600">
                    {rubrique.montant.toLocaleString('fr-FR')}
                  </TableCell>
                  {(isDetailedBulletin || isCompleteBulletin) && (
                    <TableCell className="text-right">-</TableCell>
                  )}
                </TableRow>
              ))}

              {/* Section 2: Salaire brut */}
              {brut && (
                <TableRow className="bg-gray-50 font-medium">
                  <TableCell className="font-mono">{brut.code}</TableCell>
                  <TableCell>{brut.libelle}</TableCell>
                  <TableCell className="text-right">-</TableCell>
                  <TableCell className="text-right">-</TableCell>
                  <TableCell className="text-right text-green-600">
                    {brut.montant.toLocaleString('fr-FR')}
                  </TableCell>
                  {(isDetailedBulletin || isCompleteBulletin) && (
                    <TableCell className="text-right">-</TableCell>
                  )}
                </TableRow>
              )}

              {/* Section 3: Cotisations */}
              {cotisations.map((rubrique, index) => (
                <TableRow key={`cotisation-${index}`}>
                  <TableCell className="font-mono">{rubrique.code}</TableCell>
                  <TableCell>{rubrique.libelle}</TableCell>
                  <TableCell className="text-right">
                    {rubrique.base ? rubrique.base.toLocaleString('fr-FR') : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {rubrique.taux ? `${rubrique.taux}%` : '-'}
                  </TableCell>
                  <TableCell className="text-right text-red-600">
                    -{rubrique.montant.toLocaleString('fr-FR')}
                  </TableCell>
                  {(isDetailedBulletin || isCompleteBulletin) && (
                    <TableCell className="text-right text-blue-600">
                      {rubrique.partPatronale
                        ? rubrique.partPatronale.toLocaleString('fr-FR')
                        : '-'}
                    </TableCell>
                  )}
                </TableRow>
              ))}

              <TableRow className="bg-gray-50 font-medium">
                <TableCell colSpan={4}>Total des cotisations</TableCell>
                <TableCell className="text-right text-red-600">
                  -{payslip.rubriques
                    .filter(r => r.categorie === "cotisation")
                    .reduce((acc, r) => acc + r.montant, 0)
                    .toLocaleString('fr-FR')}
                </TableCell>
                {(isDetailedBulletin || isCompleteBulletin) && (
                  <TableCell className="text-right text-blue-600">
                    {payslip.rubriques
                      .filter(r => r.categorie === "cotisation" && r.partPatronale)
                      .reduce((acc, r) => acc + (r.partPatronale || 0), 0)
                      .toLocaleString('fr-FR')}
                  </TableCell>
                )}
              </TableRow>

              {/* Section 4: Net imposable - ajouté ici entre cotisations et impôts */}
              {netImposable && (
                <TableRow className="bg-blue-50 font-medium">
                  <TableCell className="font-mono">{netImposable.code}</TableCell>
                  <TableCell>{netImposable.libelle}</TableCell>
                  <TableCell className="text-right">-</TableCell>
                  <TableCell className="text-right">-</TableCell>
                  <TableCell className="text-right text-blue-600">
                    {netImposable.montant.toLocaleString('fr-FR')}
                  </TableCell>
                  {(isDetailedBulletin || isCompleteBulletin) && (
                    <TableCell className="text-right">-</TableCell>
                  )}
                </TableRow>
              )}

              {/* Section 5: Impôts */}
              {impots.map((rubrique, index) => (
                <TableRow key={`impot-${index}`}>
                  <TableCell className="font-mono">{rubrique.code}</TableCell>
                  <TableCell>{rubrique.libelle}</TableCell>
                  <TableCell className="text-right">
                    {rubrique.base ? rubrique.base.toLocaleString('fr-FR') : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {rubrique.taux ? `${rubrique.taux}%` : '-'}
                  </TableCell>
                  <TableCell className="text-right text-red-600">
                    -{rubrique.montant.toLocaleString('fr-FR')}
                  </TableCell>
                  {(isDetailedBulletin || isCompleteBulletin) && (
                    <TableCell className="text-right">-</TableCell>
                  )}
                </TableRow>
              ))}

              <TableRow className="bg-gray-50 font-medium">
                <TableCell colSpan={4}>Total des impôts</TableCell>
                <TableCell className="text-right text-red-600">
                  -{payslip.rubriques
                    .filter(r => r.categorie === "impot")
                    .reduce((acc, r) => acc + r.montant, 0)
                    .toLocaleString('fr-FR')}
                </TableCell>
                {(isDetailedBulletin || isCompleteBulletin) && (
                  <TableCell className="text-right">-</TableCell>
                )}
              </TableRow>

              {/* Section 6: Forfait */}
              <TableRow className="bg-blue-50 font-bold">
                <TableCell colSpan={4}>Forfait sur signature de contrat</TableCell>
                <TableCell className="text-right text-blue-700 text-lg">
                  {payslip.forfait.toLocaleString('fr-FR')} F CFA
                </TableCell>
                {(isDetailedBulletin || isCompleteBulletin) && (
                  <TableCell className="text-right">-</TableCell>
                )}
              </TableRow>

              {/* Section 8: Remboursement sur avance */}
              <TableRow className="bg-blue-50 font-bold">
                <TableCell colSpan={4}>Remboursement sur avance</TableCell>
                <TableCell className="text-right text-blue-700 text-lg">
                  {payslip.remboursement.toLocaleString('fr-FR')} F CFA
                </TableCell>
                {(isDetailedBulletin || isCompleteBulletin) && (
                  <TableCell className="text-right">-</TableCell>
                )}
              </TableRow>

              {/* Section 9: Net à payer */}
              <TableRow className="bg-blue-50 font-bold">
                <TableCell colSpan={4}>Net à payer</TableCell>
                <TableCell className="text-right text-blue-700 text-lg">
                  {payslip.netAPayer.toLocaleString('fr-FR')} F CFA
                </TableCell>
                {(isDetailedBulletin || isCompleteBulletin) && (
                  <TableCell className="text-right">-</TableCell>
                )}
              </TableRow>
            </TableBody>
          </Table>

          {/* Lignes verticales en filigrane */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
            <div className="absolute top-0 bottom-0 left-[15%] w-px bg-gray-100"></div>
            <div className="absolute top-0 bottom-0 left-[40%] w-px bg-gray-100"></div>
            <div className="absolute top-0 bottom-0 left-[60%] w-px bg-gray-100"></div>
            <div className="absolute top-0 bottom-0 left-[80%] w-px bg-gray-100"></div>
          </div>
        </div>
      </div>

      {/* Section Cumuls - uniquement pour les bulletins complets */}
      {isCompleteBulletin && payslip.cumuls && payslip.cumuls.length > 0 && (
        <div className="mt-8">
          <h3 className="font-medium mb-2">Cumuls</h3>
          <Card>
            <CardContent className="p-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Libellé</TableHead>
                    <TableHead className="text-right">Période courante</TableHead>
                    <TableHead className="text-right">Année en cours</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payslip.cumuls.map((cumul: Cumul, index) => (
                    <TableRow key={`cumul-${index}`}>
                      <TableCell className="font-mono">{cumul.code}</TableCell>
                      <TableCell>{cumul.libelle}</TableCell>
                      <TableCell className="text-right">
                        {cumul.periodeCourante.toLocaleString('fr-FR')}
                      </TableCell>
                      <TableCell className="text-right">
                        {cumul.anneeEnCours.toLocaleString('fr-FR')}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Section Billetage - uniquement pour les bulletins complets */}
      {isCompleteBulletin && payslip.billetage && payslip.billetage.length > 0 && (
        <div className="mt-8">
          <h3 className="font-medium mb-2">Billetage du Net à Payer</h3>
          <Card>
            <CardContent className="p-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Valeur</TableHead>
                    <TableHead className="text-right">Quantité</TableHead>
                    <TableHead className="text-right">Montant</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payslip.billetage.map((billet: Billetage, index) => (
                    <TableRow key={`billet-${index}`}>
                      <TableCell>{billet.valeur.toLocaleString('fr-FR')} F CFA</TableCell>
                      <TableCell className="text-right">{billet.quantite}</TableCell>
                      <TableCell className="text-right">
                        {billet.montant.toLocaleString('fr-FR')}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="font-medium">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">
                      {payslip.billetage.reduce((acc, b) => acc + b.quantite, 0)}
                    </TableCell>
                    <TableCell className="text-right">
                      {payslip.billetage
                        .reduce((acc, b) => acc + b.montant, 0)
                        .toLocaleString('fr-FR')} F CFA
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Zone de signatures pour l'affichage à l'écran */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-4 border-t border-gray-200">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-700">
            <Signature className="h-4 w-4" />
            <h3 className="font-medium">Signature de l'employé</h3>
          </div>
          <div className="h-20 border-b border-gray-300 flex items-end justify-center">
            {payslip.signatureEmploye ? (
              <img
                src={payslip.signatureEmploye}
                alt="Signature employé"
                className="max-h-16 object-contain mb-1"
              />
            ) : (
              <p className="text-gray-400 text-sm italic mb-1">Espace réservé pour la signature</p>
            )}
          </div>
          <p className="text-center text-sm text-gray-600">{payslip.employeNom} {payslip.employePrenom}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-700">
            <Signature className="h-4 w-4" />
            <h3 className="font-medium">Signature du responsable</h3>
          </div>
          <div className="h-20 border-b border-gray-300 flex items-end justify-center">
            {payslip.signatureAdmin ? (
              <img
                src={payslip.signatureAdmin}
                alt="Signature admin"
                className="max-h-16 object-contain mb-1"
              />
            ) : (
              <p className="text-gray-400 text-sm italic mb-1">Espace réservé pour la signature</p>
            )}
          </div>
          <p className="text-center text-sm text-gray-600">Le Responsable Administratif</p>
        </div>
      </div>
    </div>
  );
}
