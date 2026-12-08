export const site = {
  name: "Tahiry Frédéric",
  title: "Tahiry Frédéric — Cloud / DevOps / DevSecOps",
  description:
    "Infrastructure hybride, sécurisée et automatisée. Cloud, Kubernetes, GitOps, sécurité.",
  url: "https://tahiry-cloud.com",

  links: {
    github: "https://github.com/tahiryrlzf",
    linkedin: "",
    email: "contact@tahiry-cloud.com",
    staging: "https://staging.tahiry-cloud.com",
  },

  hero: {
    eyebrow: "Cloud / DevOps / DevSecOps",
    headline: "Infrastructure hybride, sécurisée, automatisée.",
    lede1: "Administrateur systèmes et réseaux avec plus de 5 ans d'expérience en production et titulaire d'un Master 2 en Réseaux & Systèmes, je possède une solide expérience en virtualisation, réseaux, sécurité des infrastructures et supervision (VMware, Sophos, pfSense, Active Directory, Zabbix).",
    lede2: "En parallèle, je développe mes compétences en Cloud, DevOps et cybersécurité à travers deux projets pratiques : une plateforme cloud hybride intégrant Ansible, k3s, Argo CD et WireGuard, avec une chaîne CI/CD incluant des contrôles de sécurité, ainsi qu'un laboratoire SOC dédié à la supervision de sécurité, à la détection des événements, au triage des alertes et à l'automatisation de la réponse aux incidents avec Wazuh, Grafana, Loki et Shuffle.",
    ctas: [
      { label: "Voir les projets", href: "#projects", variant: "primary" },
      { label: "Voir le parcours", href: "#skills", variant: "secondary" },
      { label: "GitHub", href: "https://github.com/tahiryrlzf", variant: "secondary" },
      { label: "Me contacter", href: "mailto:contact@tahiry-cloud.com?subject=Contact%20depuis%20tahiry-cloud.com", variant: "secondary" },
    ],
  },

  projects: [
    {
      name: "tahiry-cloud-onprem",
      tagline: "Lab on-prem : cluster k3s one-prime",
      description:
        "Lab décommissionné : pfSense, VLANs 802.1Q, cluster k3s « one-prime » qui a hébergé mon portfolio, puis migration vers VPS2 avec Ansible. Conservé comme référence.",
      tags: ["one-prime", "pfSense", "802.1Q", "k3s", "Ansible", "WireGuard"],
      href: "https://github.com/tahiryrlzf/tahiry-cloud-onprem",
      status: "done" as const,
    },
    {
      name: "tahiry-cloud-platform",
      tagline: "Plateforme hybride, DevOps & DevSecOps",
      context: "Ce portfolio tourne sur cette infrastructure.",
      description:
        "Cluster Kubernetes k3s avec CI/CD GitHub Actions et déploiement GitOps par Argo CD. Les analyses Trivy (images) et Gitleaks (secrets) s'exécutent dans la CI. WireGuard sécurise l'accès réseau, Traefik expose les services, Sealed Secrets gère les secrets, et le cluster applique des NetworkPolicies et le profil PSA restricted.",
      tags: ["WireGuard", "k3s", "Traefik", "GitHub Actions", "Argo CD", "Sealed Secrets", "Trivy", "Gitleaks"],
      href: "https://github.com/tahiryrlzf/tahiry-cloud-platform",
      status: "live" as const,
    },
    {
      name: "soc-analyst-lab",
      tagline: "Laboratoire SOC : SIEM, SOAR & Réponse à incidents",
      context: "Ce SOC surveille l'infrastructure hébergeant ce portfolio.", 
      description:
        "Laboratoire de sécurité opérationnel simulant un SOC d'entreprise. Intègre Wazuh (SIEM), Grafana/Loki pour l'observabilité, et Shuffle (SOAR) pour l'automatisation. Un Case Manager personnalisé (Flask/SQLite) permet le triage des alertes, l'enrichissement IOC et la gestion des tickets d'investigation.",
      tags: ["Wazuh", "Shuffle", "Grafana", "Loki", "Flask", "SQLite", "MITRE ATT&CK", "SOAR"],
      href: "https://github.com/tahiryrlzf/soc-analyst-lab",
      status: "live" as const,
    },
  ],

  skills: [
    {
      domain: "Cloud, conteneurs & orchestration",
      items: ["k3s", "Docker", "Helm", "Kustomize", "Contabo"],
    },
    {
      domain: "DevOps, CI/CD & GitOps",
      items: ["GitHub Actions", "GHCR", "Argo CD"],
    },
    {
      domain: "DevSecOps & Cybersécurité",
      items: ["Wazuh (SIEM)", "Shuffle (SOAR)", "Trivy", "Gitleaks", "Sealed Secrets", "NetworkPolicies", "PSA restricted"],
    },
    {
      domain: "IaC & automatisation",
      items: ["Ansible (rôles, Vault)", "Bash", "Python (Flask)", "PowerShell", "Batch", "Cron"],
    },
    {
      domain: "Réseau & sécurité",
      items: [
        "pfSense",
        "Sophos Firewall",
        "VLAN 802.1Q",
        "Cisco switching",
        "WireGuard",
        "IPsec Site-to-Site",
        "SSL VPN",
        "OpenVPN",
        "Traefik",
        "Cloudflare",
        "UFW",
        "Fail2ban",
      ],
    },
    {
      domain: "Supervision & observabilité",
      items: ["Zabbix", "Prometheus", "Grafana", "Loki"],
    },
    {
      domain: "Virtualisation & IaaS",
      items: [
        "VMware vCenter/ESXi",
        "Proxmox",
        "KVM",
        "Apache CloudStack",
        "OpenStack (projet de Master 2)",
      ],
    },
    {
      domain: "Systèmes",
      items: ["Linux (Debian/Ubuntu)", "Windows Server", "Active Directory / GPO"],
    },
  ],

  journal: [
    { title: "NetworkPolicy et 502 : isoler sans casser le routage", slug: "networkpolicy-502", published: false },
    { title: "CrashLoopBackOff : egress manquant vers PostgreSQL", slug: "crashloopbackoff-egress", published: false },
    { title: "Sealed Secrets : Resource already exists (secret créé par Ansible)", slug: "sealed-secrets-already-exists", published: false },
    { title: "VLAN 802.1Q sous VMware : tagging et trunk", slug: "vlan-8021q-vmware", published: false },
    { title: "WireGuard derrière un firewall prestataire", slug: "wireguard-firewall-prestataire", published: false },
    { title: "Idempotence Ansible : le cas swapoff", slug: "idempotence-ansible-swapoff", published: false },
  ],
} as const;
