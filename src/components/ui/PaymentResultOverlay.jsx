import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'

export default function PaymentResultOverlay({ status, onClose }) {
  const isSuccess = status === 'vellykket'
  const isCancel = status === 'avbrutt'
  const isVisible = isSuccess || isCancel

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-white/90 backdrop-blur-xl rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl border border-white/40"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 transition-colors"
              aria-label="Lukk"
            >
              <X size={20} className="text-text-muted" />
            </button>

            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              {isSuccess ? (
                <CheckCircle size={64} className="text-accent-green mx-auto" strokeWidth={1.5} />
              ) : (
                <XCircle size={64} className="text-text-muted mx-auto" strokeWidth={1.5} />
              )}
            </motion.div>

            {/* Heading */}
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-text mb-3">
              {isSuccess ? 'Betaling vellykket!' : 'Betaling avbrutt'}
            </h2>

            {/* Description */}
            <p className="text-text-muted mb-8 leading-relaxed">
              {isSuccess
                ? 'Takk for din bestilling! Du vil motta en bekreftelse på e-post.'
                : 'Ingenting er belastet. Du kan prøve igjen når som helst.'}
            </p>

            {/* Action */}
            {isSuccess ? (
              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-xl font-semibold text-sm bg-primary text-white hover:bg-primary-dark transition-colors"
              >
                Flott!
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-3.5 rounded-xl font-semibold text-sm bg-bg-subtle text-text hover:bg-bg-accent transition-colors border border-border-light"
                >
                  Lukk
                </button>
                <a
                  href="#betaling"
                  onClick={onClose}
                  className="flex-1 py-3.5 rounded-xl font-semibold text-sm bg-primary text-white hover:bg-primary-dark transition-colors inline-flex items-center justify-center"
                >
                  Prøv igjen
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
