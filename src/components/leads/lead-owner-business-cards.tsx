"use client";

import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  HiOutlineArrowPath,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineBuildingOffice2,
  HiOutlineUser,
} from "react-icons/hi2";
import { FaLinkedin } from "react-icons/fa";
import type { OwnerView } from "@/lib/owner-consistency";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-[#faf8fc] px-3.5 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
      <div className="mt-0.5 min-w-0 break-words text-sm font-medium text-ink">{children}</div>
    </div>
  );
}

const NOT_FOUND = <span className="font-normal text-ink-faint">Not found</span>;

/**
 * The person: name, title, personal email, direct phone and LinkedIn.
 * Shows only fields that passed the consistency check in owner-consistency.ts.
 */
export function OwnerDetailsCard({
  owner,
  onRefresh,
  refreshing,
}: {
  owner: OwnerView | null | undefined;
  onRefresh?: () => void;
  refreshing?: boolean;
}) {
  const o = owner ?? null;
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <CardTitle className="flex items-center gap-2.5 text-[17px]">
            <HiOutlineUser className="h-5 w-5 shrink-0 text-brand-600" />
            Owner details
          </CardTitle>
          <p className="text-[13px] leading-relaxed text-ink-muted">
            The person who owns or runs this business. A field is shown only when it
            matches this business and this person.
          </p>
        </div>
        {onRefresh ? (
          <Button size="sm" variant="secondary" onClick={onRefresh} disabled={refreshing}>
            <HiOutlineArrowPath className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Searching…" : "Search again"}
          </Button>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Owner name">
            {o?.name ?? NOT_FOUND}
            {o?.name && o.sourceUrl ? (
              <a
                href={o.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 block text-[11px] font-medium text-brand-600 hover:underline"
              >
                View public source
              </a>
            ) : null}
          </Field>
          <Field label="Title">{o?.title ?? NOT_FOUND}</Field>
          <Field label="Owner email">
            {o?.email ? (
              <>
                <a href={`mailto:${o.email}`} className="hover:underline">
                  {o.email}
                </a>
                <span
                  className={`mt-1 block w-fit rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                    o.emailConfirmed
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {o.emailConfirmed ? "Mailbox confirmed" : "Not confirmed yet"}
                </span>
              </>
            ) : (
              NOT_FOUND
            )}
          </Field>
          <Field label="Owner direct phone">
            {o?.phone ? (
              <a href={`tel:${o.phone}`} className="hover:underline">
                {o.phone}
              </a>
            ) : (
              NOT_FOUND
            )}
          </Field>
          <Field label="Personal LinkedIn">
            {o?.linkedin ? (
              <a
                href={o.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-brand-600 hover:underline"
              >
                <FaLinkedin className="h-3.5 w-3.5 text-[#0a66c2]" />
                View profile
                <HiOutlineArrowTopRightOnSquare className="h-3 w-3" />
              </a>
            ) : (
              NOT_FOUND
            )}
          </Field>
        </div>
        {o?.withheld.length ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-3 text-[12px] leading-relaxed text-amber-900">
            <p className="font-semibold">Some stored data was not shown</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4">
              {o.withheld.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export type BusinessRecordsLead = {
  legalBusinessName?: string | null;
  registrationNumber?: string | null;
  registrationStatus?: string | null;
  entityType?: string | null;
  registrationJurisdiction?: string | null;
  registeredState?: string | null;
  registrationSourceUrl?: string | null;
  businessEstablishedDate?: string | null;
  yearsInBusiness?: number | null;
  domainName?: string | null;
  domainCreatedDate?: string | null;
  domainAgeYears?: number | null;
  domainRegistrar?: string | null;
  employeeCount?: number | null;
  companySizeCategory?: string | null;
  locationCount?: number | null;
  isFranchiseOrEnterprise?: boolean;
};

function year(value?: string | null): string | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : String(d.getFullYear());
}

/**
 * Company records: registration, age, domain and size. Every row is a stored
 * value; nothing is filled in by default, so a missing record shows as missing.
 */
export function BusinessRecordsCard({ lead }: { lead: BusinessRecordsLead }) {
  const registered = Boolean(lead.registrationNumber);
  const rows: Array<[string, ReactNode]> = [];
  const add = (label: string, value: ReactNode | null | undefined | false) => {
    if (value !== null && value !== undefined && value !== false && value !== "") {
      rows.push([label, value]);
    }
  };

  add("Legal name", lead.legalBusinessName);
  add("Registration number", lead.registrationNumber);
  // Registry fields mean something only when a registration record was found.
  add("Registry status", registered && lead.registrationStatus);
  add("Entity type", registered && lead.entityType);
  add("Registered in", registered && (lead.registrationJurisdiction ?? lead.registeredState));
  add(
    "Established",
    year(lead.businessEstablishedDate) ??
      (lead.yearsInBusiness ? `About ${lead.yearsInBusiness} years in business` : null),
  );
  add("Website domain", lead.domainName);
  add(
    "Domain registered",
    year(lead.domainCreatedDate) ??
      (lead.domainAgeYears != null ? `About ${lead.domainAgeYears} years ago` : null),
  );
  add("Domain registrar", lead.domainRegistrar);
  add(
    "Team size (estimate)",
    lead.employeeCount != null
      ? `About ${lead.employeeCount}`
      : lead.companySizeCategory
        ? `${lead.companySizeCategory} people`
        : null,
  );
  add("Locations", lead.locationCount != null && lead.locationCount > 1 ? lead.locationCount : null);
  add("Type", lead.isFranchiseOrEnterprise ? "Franchise or multi-location company" : null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5 text-[17px]">
          <HiOutlineBuildingOffice2 className="h-5 w-5 shrink-0 text-brand-600" />
          Business records
        </CardTitle>
        <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
          Company facts found for this business. Only records that were actually found are listed.
        </p>
      </CardHeader>
      <CardContent>
        {rows.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {rows.map(([label, value]) => (
              <Field key={label} label={label}>
                {value}
              </Field>
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-ink-muted">No company records found for this business yet.</p>
        )}
        {registered && lead.registrationSourceUrl ? (
          <a
            href={lead.registrationSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-[12px] font-medium text-brand-600 hover:underline"
          >
            View registration source
          </a>
        ) : null}
      </CardContent>
    </Card>
  );
}
