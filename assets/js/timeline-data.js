// Data for the TimelineJS widget on the Bio page.
// Edit this file to add or change timeline entries.
// Ongoing entries end at the current month, so their bars extend to today.
function nowDate() { return { year: new Date().getFullYear(), month: new Date().getMonth() + 1 }; }

window.timelineData = {
  title: {
    text: {
      headline: "Vedang Joshi",
      text: "<p>Education, industry and research timeline. Use the arrows or drag the bar below to browse.</p>"
    }
  },
  events: [
    {
      start_date: { year: 2018 },
      end_date: { year: 2022 },
      group: "Education",
      media: {
        url: "/images/University_of_Bristol_logo.png",
        thumbnail: "/images/University_of_Bristol_logo.png",
        caption: ""
      },
      text: {
        headline: "University of Bristol",
        text: "<p>MEng (Hons) in Engineering Mathematics</p>"
      }
    },
    {
      start_date: { year: 2020, month: 6 },
      end_date: { year: 2020, month: 8 },
      group: "Research",
      media: {
        url: "/images/imperial.png",
        thumbnail: "/images/imperial.png",
        caption: ""
      },
      text: {
        headline: "Imperial College London",
        text: "<p>Research Assistant. Node-centralities in mitochondrial protein interaction networks for predicting gene essentiality.</p>"
      }
    },
    {
      start_date: { year: 2021, month: 6 },
      end_date: { year: 2021, month: 8 },
      group: "Research",
      media: {
        url: "/images/cam_logo.png",
        thumbnail: "/images/cam_logo.png",
        caption: ""
      },
      text: {
        headline: "University of Cambridge",
        text: "<p>Research Assistant. Stochastic epidemiological simulations on Citrus Huanglongbing and tree pest spread through road networks.</p>"
      }
    },
    {
      start_date: { year: 2022, month: 9 },
      end_date: { year: 2024, month: 9 },
      group: "Employment",
      media: {
        url: "/images/Boeing_full_logo.png",
        thumbnail: "/images/Boeing_full_logo.png",
        caption: ""
      },
      text: {
        headline: "Boeing UK: Rotational Graduate Scheme",
        text: "<p>Market Intelligence, Strategic Experimentation &amp; Analysis, Research, Development &amp; Engineering Strategy, and TLCS-2 Project Engineering.</p>"
      }
    },
    {
      start_date: { year: 2023 },
      end_date: nowDate(),
      group: "Education",
      media: {
        url: "/images/kcl_logo.png",
        thumbnail: "/images/kcl_logo.png",
        caption: ""
      },
      text: {
        headline: "King's College London",
        text: "<p>PhD in Computational Engineering (ongoing, part-time)</p>"
      }
    },
    {
      start_date: { year: 2024, month: 9 },
      end_date: nowDate(),
      group: "Employment",
      media: {
        url: "/images/Boeing_full_logo.png",
        thumbnail: "/images/Boeing_full_logo.png",
        caption: ""
      },
      text: {
        headline: "Boeing UK: Software Systems Engineer",
        text: "<p>Ongoing</p>"
      }
    }
  ]
};

