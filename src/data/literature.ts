export const literatureData = {
  novels: [
    {
      id: 1,
      title: "The Reverter",
      description: "A lovecraftian inspired journey back in time. Anirudh is a modest guy struck with the tragedies of world war 3. A nuclear strike which should have killed him, instead has him transferred 7 years in the past right before COVID-19. Can he save the world for WW3? or is something darker lurking in the background...",
      coverUrl: "Novels/TheReverter.jpg",
      publishDate: "December 2024",
      link: "https://www.amazon.com/Reverter-Achintya-Nigam/dp/B0DMVQJRY7",
    },
  ],
  academics: [
    {
      id: 1,
      title: "Multicore Implementation of Kyber on RP2350A for Resource Constrained Environments",
      abstract: "Quantum computers pose a serious threat to conventional public-key cryptography, motivating the adoption of post-quantum schemes such as Kyber. Resource-constrained devices, however, face challenges in sustaining the added computational cost. This paper implements and evaluates single-core and multicore variants of Kyber on the Raspberry Pi Pico 2 W (RP2350A), with emphasis on runtime and energy efficiency. Across parameter sets, multicore key generation reduces runtime by approximately 26-28%, while encapsulation and decapsulation exhibit more modest improvements of up to 3-4%, with minor variance across security levels and sampling sizes. Power measurements indicate that total energy per operation decreases by 8.9-10.9%, despite a 1.3× increase in transient peak current, resulting in an overall energy-efficiency improvement of approximately 17% when normalized per unit time.",
      journal: "IEEE Access",
      publishDate: "March 2026",
      link: "https://ieeexplore.ieee.org/document/11456492",
    },
    {
      id: 2,
      title: "From Algorithms to Implementation: A 2026 Roadmap for Post-Quantum Resilience in Blockchains and Hardware Wallets",
      abstract: "The advent of cryptographically relevant quantum computers is a very fundamental threat to the elliptic  curve cryptography (ECC) basis of contemporary blockchains. While early research in post-quantum cryptography (PQC) focused on algorithmic comparisons, the 2025-2026 landscape has shifted towards bridging the deployment realism gap. This paper will provide a systems-level analysis of the integration of PQC across the blockchain stack, focusing on validator throughput, bandwidth constraints, and hardware wallet limitations. We discuss how classical Elliptic-Curve Digital Signature Algorithm (ECDSA) transitions to NIST-standardized schemes such as the Module-Lattice Key Encapsulation Mechanism (ML-KEM) and Module-Lattice Digital Signature Algorithm (ML-DSA), and how the resulting inﬂation in signature sizes aﬀects transaction throughput and network scalability. We also examine the gap between next-generation quantum-prepared hardware and previous secure elements (SEs), and identify ﬁrmware validation as a key aspiration for integrating PQC. Based on these results, we propose a detailed migration roadmap that relies on hybrid cryptographic designs, a progressive rollout, and hardware-eﬃcient implementations. We ﬁnd that the main bottleneck to the immediate adoption of PQC is not key exchange but rather signature overhead, which imposes serious limitations on throughput, storage, and economic feasibility in blockchain systems.",
    journal: "IEEE Access",
    publishDate: "December 2026",
    link: "https://journals.jps.jp/doi/epdf/10.7566/JPSCP.47.013002"
    }
  ],
};

