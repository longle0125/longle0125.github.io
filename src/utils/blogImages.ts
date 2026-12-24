import sharp from "astro/assets/services/sharp";

// Constrained Markdown photos otherwise include a full-resolution fallback
// and advertise their original size even inside the 48rem reading column.
export default {
  ...sharp,
  validateOptions(options, config, logger) {
    if (options.width && options.width > 768 && options.widths?.length) {
      const width = options.width;
      if (options.height)
        options.height = Math.round((options.height * 768) / width);
      options.width = 768;
      options.widths = options.widths.filter(w => w <= 1440);
      options.sizes = "(min-width: 48rem) 728px, calc(100vw - 2.5rem)";
    }
    return sharp.validateOptions!(options, config, logger);
  },
} satisfies typeof sharp;
