"use client";
import { Mail } from "lucide-react";
import { company } from "@/lib/content";

export function DemoForm() {
  return (
    <form
      className="demo-form"
      onSubmit={(event) => {
        event.preventDefault();
        const email = new FormData(event.currentTarget).get("email");
        const body =
          "Bonjour, je souhaite organiser une démonstration de Global Cluster. Vous pouvez me recontacter à cette adresse : " +
          email;
        window.location.href =
          "mailto:" +
          company.email +
          "?subject=Démo%20Global%20Cluster&body=" +
          encodeURIComponent(body);
      }}
    >
      <label htmlFor="demo-email">Votre e-mail professionnel</label>
      <div>
        <input
          id="demo-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="nom@entreprise.dz"
          required
        />
        <button className="button">
          <Mail size={16} />
          Préparer l’e-mail
        </button>
      </div>
      <a href={"mailto:" + company.email}>{company.email}</a>
    </form>
  );
}
