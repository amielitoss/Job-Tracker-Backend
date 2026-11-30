import type { Response } from "express";
import {
  applicationStatuses,
  type ApplicationStatus,
  type ApplicationType,
} from "../types/application.types.js";
import type { AuthenticatedRequest } from "../types/auth.types.js";
import pool from "../config/db.js";

type CreateApplicationBody = Omit<ApplicationType, "id">;

// GET
const getApplications = async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId;
  try {
    const result = await pool.query(
      "SELECT * FROM applications WHERE user_id = $1;",
      [userId],
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "FAILED", message: "Unable to fetch applications" });
  }
};
// GET

const isValidStatus = (status: ApplicationStatus) => {
  return applicationStatuses.includes(status);
};

const isEmptyText = (value: string) => {
  return !value.trim();
};

const isValidUUID = (id: string) => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};

// GET by ID
const getApplicationById = async (
  req: AuthenticatedRequest<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    if (!isValidUUID(id)) {
      return res.status(400).json({
        status: "FAILED",
        message: "Invalid application id",
      });
    }
    const result = await pool.query(
      "SELECT * FROM applications WHERE id = $1 AND user_id = $2",
      [id, userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: "FAILED",
        message: `No application with the id ${id}`,
      });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "FAILED", message: "Unable to fetch application" });
  }
};
// GET by ID

// POST
const createApplication = async (req: AuthenticatedRequest, res: Response) => {
  const {
    company,
    role,
    status,
    date,
    location,
    notes,
  }: CreateApplicationBody = req.body;
  const userId = req.userId;

  if (
    !company ||
    !company.trim() ||
    !role ||
    !role.trim() ||
    !status ||
    !date ||
    !location ||
    !location.trim()
  ) {
    return res.status(400).json({
      status: "FAILED",
      message: "Please provide the important details",
    });
  }

  if (!isValidStatus(status)) {
    return res.status(400).json({
      status: "FAILED",
      message: "Status must be Applied, Interview, Offer, or Rejected",
    });
  }

  try {
    const result = await pool.query(
      "INSERT INTO applications (company, role, status, date, location, notes, user_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;",
      [
        company.trim(),
        role.trim(),
        status,
        date,
        location,
        notes ?? null,
        userId,
      ],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "FAILED", message: "Unable to create application" });
  }
};
// POST

// PATCH
const updateApplication = async (
  req: AuthenticatedRequest<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;
  const {
    company,
    role,
    status,
    date,
    location,
    notes,
  }: Partial<CreateApplicationBody> = req.body;
  const userId = req.userId;

  if (!isValidUUID(id)) {
    return res.status(400).json({
      status: "FAILED",
      message: "Invalid application id",
    });
  }

  if (company !== undefined) {
    if (isEmptyText(company)) {
      return res.status(400).json({
        status: "FAILED",
        message: "Company cannot be empty",
      });
    }
  }

  if (role !== undefined) {
    if (isEmptyText(role)) {
      return res.status(400).json({
        status: "FAILED",
        message: "Role cannot be empty",
      });
    }
  }

  if (location !== undefined) {
    if (isEmptyText(location)) {
      return res.status(400).json({
        status: "FAILED",
        message: "Location cannot be empty",
      });
    }
  }

  if (date !== undefined) {
    if (isEmptyText(date)) {
      return res.status(400).json({
        status: "FAILED",
        message: "Date cannot be empty",
      });
    }
  }

  if (status !== undefined && !isValidStatus(status)) {
    return res.status(400).json({
      status: "FAILED",
      message: "Status must be Applied, Interview, Offer, or Rejected",
    });
  }

  try {
    const result = await pool.query(
      "UPDATE applications SET company = COALESCE($1, company), role = COALESCE($2, role), status = COALESCE($3, status), date = COALESCE($4, date), location = COALESCE($5, location), notes = COALESCE($6, notes) WHERE id = $7 AND user_id = $8 RETURNING *;",
      [
        company ? company.trim() : null,
        role ? role.trim() : null,
        status ?? null,
        date ?? null,
        location ?? null,
        notes ?? null,
        id,
        userId,
      ],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: "FAILED",
        message: `No application with the id ${id}`,
      });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "FAILED",
      message: "Unable to update application",
    });
  }
};
// PATCH

// DELETE
const deleteApplication = async (
  req: AuthenticatedRequest<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;
  const userId = req.userId;

  if (!isValidUUID(id)) {
    return res.status(400).json({
      status: "FAILED",
      message: "Invalid application id",
    });
  }

  try {
    const result = await pool.query(
      "DELETE FROM applications WHERE id = $1 and user_id = $2 RETURNING *;",
      [id, userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: "FAILED",
        message: `No application with the id ${id}`,
      });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "FAILED",
      message: "Unable to delete application",
    });
  }
};
// DELETE

// DELETE (CLEAR APPLICATIONS)
const clearApplications = async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.userId;
  try {
    const result = await pool.query(
      "DELETE FROM applications WHERE user_id = $1",
      [userId],
    );

    return res.status(200).json({
      status: "OK",
      deleted: result.rowCount,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "FAILED",
      message: "Unable to delete application",
    });
  }
};
// DELETE (CLEAR APPLICATIONS)

export {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  clearApplications,
};
