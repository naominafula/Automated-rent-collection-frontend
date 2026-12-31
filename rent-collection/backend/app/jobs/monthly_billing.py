"""Monthly invoice generation job placeholder.

Implement an idempotent monthly job before scheduling it: one invoice per tenant
per billing period, with a database uniqueness constraint on that period.
"""

def generate_monthly_invoices():
    raise NotImplementedError("Monthly billing job is the next implementation milestone.")
